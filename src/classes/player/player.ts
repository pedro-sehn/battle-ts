import { PLAYER_CONSTANTS } from "../../lib/constants.js";
import type { PlayerData, PlayerInit } from "./player.types.js";

class Player implements PlayerData {
  name;
  attributes;

  constructor({ name, attributes }: PlayerInit) {
    this.name = name;
    this.attributes = {
      hp: attributes?.hp || PLAYER_CONSTANTS.attributes.hp,
      dmg: attributes?.dmg || PLAYER_CONSTANTS.attributes.dmg,
      block: {
        cooldown:
          attributes?.block?.cooldown ||
          PLAYER_CONSTANTS.attributes.block.cooldown,
        ...(attributes?.block?.lastActive && {
          lastActive: attributes.block.lastActive,
        }),
      },
    };
  }

  isAlive() {
    return this.attributes.hp > 0;
  }

  isBlocking() {
    if (!this.attributes.block.lastActive) return false;

    const blockExpiry =
      this.attributes.block.lastActive.getTime() +
      this.attributes.block.cooldown;

    return new Date().getTime() < blockExpiry;
  }

  attack(targets: PlayerData[] | PlayerData) {
    const targetList = Array.isArray(targets) ? targets : [targets];

    for (const target of targetList) {
      target.attributes.hp -= this.attributes.dmg;
    }

    return true;
  }

  block() {
    if (this.isBlocking()) return false;

    this.attributes.block.lastActive = new Date();

    return true;
  }
}

export { Player };
