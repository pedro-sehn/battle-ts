import { Game } from "../classes/game/game.js";
import type { Player } from "../classes/player/player.js";
import { randomInt, randomItem } from "../lib/utils.js";

type SimulateOptions = {
  intervalMs?: number;
  maxRounds?: number;
  seedPlayers?: number;
  log?: boolean;
};

type SimResult = {
  rounds: number;
  winner: string | null;
  reason: "winner" | "maxRounds" | "draw";
};

const NAME_POOL = ["Arthur", "Otávio", "Pedro", "Vitor"];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function seedRoster(game: Game, count: number, log: boolean) {
  const names = [...NAME_POOL];

  for (let i = 0; i < count; i++) {
    const name = names.length
      ? names.splice(randomInt(0, names.length - 1), 1)[0]
      : `Fighter-${i + 1}`;

    const player = game.spawn(name!, {
      hp: randomInt(80, 120),
      dmg: randomInt(10, 30),
    });

    if (log) {
      console.log(
        `[seed] ${player.name} (${player.attributes.hp}hp, ${player.attributes.dmg}dmg)`,
      );
    }
  }
}

class Simulation {
  private game: Game;
  private options: SimulateOptions;
  private running = false;

  constructor(game: Game, options: SimulateOptions = {}) {
    this.game = game;
    this.options = options;
  }

  start(): Promise<SimResult> {
    if (this.running) {
      throw new Error("Simulation is already running");
    }

    this.running = true;

    return this.run().finally(() => {
      this.running = false;
    });
  }

  private async run(): Promise<SimResult> {
    const game = this.game;
    const {
      intervalMs = 500,
      maxRounds = 50,
      seedPlayers = 3,
      log = true,
    } = this.options;

    if (game.roster().length === 0) {
      seedRoster(game, seedPlayers, log);
    }

    const alive = () => game.roster().filter((p: Player) => p.isAlive());

    let rounds = 0;

    while (rounds < maxRounds) {
      rounds++;

      const fighters = alive();

      if (fighters.length < 2) {
        // One survivor only counts as a winner once a real fight has existed.
        if (fighters.length === 1 && game.roster().length > 1) {
          const winner = fighters[0]!.name;
          if (log)
            console.log(`\nWinner: ${winner} after ${rounds - 1} rounds`);
          if (log) console.log(game.status());
          return { rounds: rounds - 1, winner, reason: "winner" };
        }

        if (log) console.log(`round ${rounds}: waiting for players...`);
        await delay(intervalMs);
        continue;
      }

      const actor = randomItem(fighters)!;
      const wantsToBlock = Math.random() < 0.3;

      let line: string;
      if (wantsToBlock) {
        line = game.block(actor.name);
      } else {
        const target = randomItem(fighters.filter((p) => p !== actor))!;
        line = game.attack(actor.name, [target.name]);
      }

      if (log) console.log(`round ${rounds}: ${line}`);

      await delay(intervalMs);
    }

    const survivors = alive();
    const winner = survivors.length === 1 ? survivors[0]!.name : null;
    const reason = winner
      ? "winner"
      : survivors.length === 0
        ? "draw"
        : "maxRounds";

    if (log) {
      console.log(
        `\n${winner ? `Winner: ${winner}` : `Stopped at round cap (${reason})`} after ${rounds} rounds`,
      );
      console.log(game.status());
    }

    return { rounds, winner, reason };
  }
}

export { Simulation, type SimulateOptions, type SimResult };
