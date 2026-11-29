import { Castle } from "./Castle.js";
import { StoneCastle } from "./StoneCastle/StoneCastle.js";
import { WoodFort } from "./WoodFort/WoodFort.js";

const types = {
  stone: StoneCastle,
  wood: WoodFort,
};

export function createCastle(config) {
  const type = config?.type;
  const CastleClass = types[type];

  if (!CastleClass) {
    throw new Error(`Неизвестный тип базы: ${type}`);
  }

  // Передаем весь объект конфига (с width, hp, armor) в класс
  return new CastleClass(config);
}
