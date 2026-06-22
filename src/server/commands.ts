import type { Game } from "../classes/game/game.js";

const HELP = [
  "Commands:",
  "  spawn <name> [hp] [dmg] [cooldown]  create a player",
  "  attack <name> <target...>           attack one or more players",
  "  block <name>                        raise a block",
  "  status [name]                       show state of one or all players",
  "  help                                show this message",
  "  quit                                close the connection",
].join("\n");

function parseNumber(label: string, raw: string | undefined) {
  if (raw === undefined) return undefined;

  const value = Number(raw);
  if (!Number.isFinite(value)) {
    throw new Error(`${label} must be a number, got "${raw}"`);
  }

  return value;
}

function dispatch(game: Game, line: string): string {
  const [command, ...args] = line.trim().split(/\s+/).filter(Boolean);

  if (!command) return "";

  try {
    switch (command.toLowerCase()) {
      case "spawn": {
        const [name, hp, dmg, cooldown] = args;
        if (!name) throw new Error("usage: spawn <name> [hp] [dmg] [cooldown]");

        const player = game.spawn(name, {
          hp: parseNumber("hp", hp),
          dmg: parseNumber("dmg", dmg),
          block: { cooldown: parseNumber("cooldown", cooldown) },
        });

        return `Spawned ${player.name} (${player.attributes.hp}hp, ${player.attributes.dmg}dmg)`;
      }

      case "attack": {
        const [attacker, ...targets] = args;
        if (!attacker || targets.length === 0) {
          throw new Error("usage: attack <name> <target...>");
        }

        return game.attack(attacker, targets);
      }

      case "block": {
        const [name] = args;
        if (!name) throw new Error("usage: block <name>");

        return game.block(name);
      }

      case "status":
        return game.status(args[0]);

      case "help":
        return HELP;

      default:
        return `Unknown command "${command}". Type "help" for the list.`;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return `Error: ${message}`;
  }
}

export { dispatch, HELP };
