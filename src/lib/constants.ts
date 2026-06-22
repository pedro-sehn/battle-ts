import type { PlayerData } from "../classes/player/player.types.js";

const PLAYER_CONSTANTS: Omit<PlayerData, "name"> = {
  attributes: {
    hp: 100,
    dmg: 20,
    block: {
      cooldown: 300,
    },
  },
};

export { PLAYER_CONSTANTS };
