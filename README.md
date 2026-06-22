# battle

A tiny turn-based battle simulator written in TypeScript. It runs a TCP
server that you connect to with a plain terminal (`nc`/`telnet`), spawn
fighters, and have them attack and block each other in real time. An optional
autonomous simulation mode lets the bots fight on their own while you watch — or
jump in and add fighters mid-battle.

## Requirements

- Node.js 24+ (see [`.tool-versions`](.tool-versions))
- No runtime dependencies — everything uses Node's built-ins. [`tsx`](https://github.com/privatenumber/tsx)
  and `typescript` are the only dev dependencies.

## Getting started

```bash
npm install
cp .env.example .env   # optional, defaults are sensible
npm run dev
```

The server starts on `PORT` (default `3000`). In `dev` it pre-spawns two demo
fighters, `Arthur` and `Pedro`, each with `100hp`, `20dmg`, and a `300ms` block
cooldown.

Connect from another terminal:

```bash
nc localhost 3000
```

You'll get a prompt where you can type commands:

```
Connected to battle simulator. Type "help".
> status
Arthur: 100hp | alive
Pedro: 100hp | alive
> attack Arthur Pedro
Pedro took 20 dmg (hp: 80)
> block Pedro
Pedro is now blocking
> attack Arthur Pedro
Pedro blocked the attack (hp: 80)
```

## Commands

| Command | Description |
| --- | --- |
| `spawn <name> [hp] [dmg] [cooldown]` | Create a player. Omitted attributes fall back to defaults (`100hp`, `20dmg`, `300ms`). |
| `attack <name> <target...>` | Attack one or more players. Blocking targets take no damage. |
| `block <name>` | Raise a block that absorbs attacks until its cooldown expires. |
| `status [name]` | Show the state of one player, or everyone in the arena. |
| `help` | List the available commands. |
| `quit` / `exit` | Close the connection. |

## Game rules

- **HP** — A player is *alive* while `hp > 0` and *defeated* otherwise. Defeated
  players cannot attack.
- **Damage** — An attack subtracts the attacker's `dmg` from each target's `hp`.
  You can hit multiple targets in one `attack` command.
- **Blocking** — `block` raises a shield that stays up for `cooldown`
  milliseconds. While blocking, a player takes no damage. You can't re-block while
  already blocking.
- Player names are case-insensitive and must be unique. A player can't attack
  itself.

## Simulation mode

Run an autonomous battle where bots act on their own:

```bash
npm run sim
```

This boots the same TCP server and, after a 30-second warm-up, starts a
simulation. On each round a random living fighter either attacks another fighter
(70%) or blocks (30%), pausing `INTERVAL_MS` between rounds. The battle ends when
one fighter remains, everyone is wiped out (draw), or `MAX_ROUNDS` is reached.

While the warm-up countdown runs (or any time during the fight), connect with
`nc localhost 3000` and use `spawn` to add your own fighters to the arena. If no
players exist when the simulation starts, it seeds a random roster drawn from a
built-in name pool.

## Configuration

Configuration is read from environment variables (loaded from `.env` if present):

| Variable | Default | Used by | Description |
| --- | --- | --- | --- |
| `PORT` | `3000` | `dev`, `sim` | TCP port the server listens on. |
| `INTERVAL_MS` | `500` | `sim` | Delay between simulation rounds, in ms. |
| `MAX_ROUNDS` | `50` | `sim` | Round cap before the simulation stops. |

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Run the server with `tsx watch` and two demo fighters. |
| `npm run sim` | Run the server plus the autonomous simulation. |
| `npm run build` | Compile TypeScript to `dist/` with `tsc`. |
| `npm start` | Run the compiled server from `dist/`. |

## Project structure

```
src/
  index.ts              entry point — sets up a Game and starts the server
  server/
    server.ts           TCP server: per-client prompt and line handling
    commands.ts         parses input lines and dispatches to the Game
  classes/
    game/game.ts        Game: owns the roster, attack/block/status logic
    player/player.ts    Player: hp, damage, and block state
  simulation/
    index.ts            entry point for simulation mode
    simulate.ts         Simulation: autonomous round loop
  lib/
    constants.ts        default player attributes
    utils.ts            small random helpers
```

## License

ISC © Pedro Sehn
