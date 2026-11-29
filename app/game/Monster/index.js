import { Monster } from "./Monster.js";
import { RunnerMonster } from "./RunnerMonster/RunnerMonster.js";
import { WalkerMonster } from "./WalkerMonster/WalkerMonster.js";

const types = {
  runner: RunnerMonster,
  walker: WalkerMonster,
};

export function createMonster(type, x, y) {
  const MonsterClass = types[type];
  if (!MonsterClass) {
    console.warn(`Неизвестный тип монстра: ${type}, используем базового`);
    return new Monster(x, y, 10, 50); // Дефолтные статы, если пришел мусор
  }
  return new MonsterClass(x, y);
}
