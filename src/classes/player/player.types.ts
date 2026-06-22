type PlayerAttributes = {
  hp: number;
  dmg: number;
  block: { lastActive?: Date; cooldown: number };
};

interface PlayerData {
  name: string;
  attributes: PlayerAttributes;
}

type PlayerInit = {
  name: string;
  attributes?: {
    hp?: number | undefined;
    dmg?: number | undefined;
    block?: { cooldown?: number | undefined; lastActive?: Date } | undefined;
  };
};

export { type PlayerData, type PlayerAttributes, type PlayerInit };
