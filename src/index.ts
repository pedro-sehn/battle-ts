import { Game } from "./classes/game/game.js";
import { startServer } from "./server/server.js";

const game = new Game();

// Pre-spawn the original demo characters.
game.spawn("Arthur", { dmg: 20, hp: 100, block: { cooldown: 300 } });
game.spawn("Pedro", { dmg: 20, hp: 100, block: { cooldown: 300 } });

const port = Number(process.env.PORT) || 3000;

startServer(game, port);
