import { Player } from "../player/player.js";
import type { PlayerInit } from "../player/player.types.js";

class Game {
  private players = new Map<string, Player>();

  private key(name: string) {
    return name.toLowerCase();
  }

  spawn(name: string, attributes?: PlayerInit["attributes"]) {
    const key = this.key(name);

    if (this.players.has(key)) {
      throw new Error(`Player "${name}" already exists`);
    }

    const player = new Player({ name, ...(attributes && { attributes }) });
    this.players.set(key, player);

    return player;
  }

  get(name: string) {
    const player = this.players.get(this.key(name));

    if (!player) throw new Error(`No player named "${name}"`);

    return player;
  }

  roster() {
    return [...this.players.values()];
  }

  attack(attackerName: string, targetNames: string[]) {
    const attacker = this.get(attackerName);

    if (!attacker.isAlive()) {
      throw new Error(`${attacker.name} is down and cannot attack`);
    }

    const lines: string[] = [];

    for (const targetName of targetNames) {
      const target = this.get(targetName);

      if (target === attacker) {
        lines.push(`${attacker.name} cannot attack itself`);
        continue;
      }

      if (target.isBlocking()) {
        lines.push(`${target.name} blocked the attack (hp: ${target.attributes.hp})`);
        continue;
      }

      attacker.attack(target);

      const fate = target.isAlive() ? "" : " — defeated!";
      lines.push(
        `${target.name} took ${attacker.attributes.dmg} dmg (hp: ${target.attributes.hp})${fate}`,
      );
    }

    return lines.join("\n");
  }

  block(name: string) {
    const player = this.get(name);

    return player.block()
      ? `${player.name} is now blocking`
      : `${player.name} is already blocking`;
  }

  status(name?: string) {
    const players = name ? [this.get(name)] : [...this.players.values()];

    if (players.length === 0) return "No players in the arena";

    return players
      .map(
        (p) =>
          `${p.name}: ${p.attributes.hp}hp | ${p.isAlive() ? "alive" : "dead"}${
            p.isBlocking() ? " | blocking" : ""
          }`,
      )
      .join("\n");
  }
}

export { Game };
