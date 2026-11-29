import { Castle } from "./Castle.js";
import { StoneCastle } from "./StoneCastle/StoneCastle.js";
import { WoodFort } from "./WoodFort/WoodFort.js";

const types = {
  stone: StoneCastle,
  wood: WoodFort,
};

export function createCastle(type, x, y) {
  const CastleClass = types[type];
  if (!CastleClass) {
    console.warn(`Неизвестный тип базы: ${type}, используем базовую`);
    return new Castle(x, y, 100, 0);
  }
  return new CastleClass(x, y);
}
