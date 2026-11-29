import { RunnerMonster } from "./RunnerMonster/RunnerMonster.js";
import { WalkerMonster } from "./WalkerMonster/WalkerMonster.js";

const types = {
  runner: RunnerMonster,
  walker: WalkerMonster,
};

export function createMonster(config, x, y) {
  const type = config?.type;
  const MonsterClass = types[type];
  if (!MonsterClass) throw new Error(`Неизвестный тип монстра: ${type}`);

  return new MonsterClass(config, x, y);
}
