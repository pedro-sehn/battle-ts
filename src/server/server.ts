import net from "node:net";
import readline from "node:readline";

import type { Game } from "../classes/game/game.js";
import { dispatch } from "./commands.js";

function startServer(game: Game, port: number) {
  const server = net.createServer((socket) => {
    const peer = `${socket.remoteAddress}:${socket.remotePort}`;
    console.log(`+ client connected (${peer})`);

    socket.write('Connected to battle simulator. Type "help".\n> ');

    const rl = readline.createInterface({ input: socket });

    rl.on("line", (line) => {
      const trimmed = line.trim();

      if (trimmed === "quit" || trimmed === "exit") {
        socket.end("Bye!\n");
        return;
      }

      const response = dispatch(game, line);
      if (response) socket.write(response + "\n");
      socket.write("> ");
    });

    socket.on("close", () => {
      rl.close();
      console.log(`- client disconnected (${peer})`);
    });

    socket.on("error", (err) => console.log(`! socket error (${peer}): ${err.message}`));
  });

  server.listen(port, () => console.log(`battle simulator listening on :${port}`));

  return server;
}

export { startServer };
