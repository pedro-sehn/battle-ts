import { Game } from "../classes/game/game.js";
import { startServer } from "../server/server.js";
import { Simulation } from "./simulate.js";

const game = new Game();

const port = Number(process.env.PORT) || 3000;
startServer(game, port);

const simulation = new Simulation(game, {
  intervalMs: Number(process.env.INTERVAL_MS) || 500,
  maxRounds: Number(process.env.MAX_ROUNDS) || 50,
});

const startTime = 30;

console.log(
  `Simulation starting in ${startTime} seconds. Connect with "nc localhost ${port}" and`,
);
console.log('use "spawn <name> [hp] [dmg]" to add fighters while it runs.\n');

setTimeout(() => {
  simulation.start().catch((err) => console.error("Simulation crashed:", err));
}, startTime * 1000);
