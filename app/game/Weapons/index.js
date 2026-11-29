import { Machinegun } from "./Machinegun/Machinegun.js";
import { Cannon } from "./Cannon/Cannon.js";

const types = {
  machinegun: Machinegun,
  cannon: Cannon,
};

export function createWeapon(config, x, y) {
  const type = config?.type;
  const WeaponClass = types[type];

  if (!WeaponClass) {
    throw new Error(`Неизвестный тип пушки: ${type}`);
  }

  return new WeaponClass(config, x, y);
}
