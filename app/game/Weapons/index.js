import { Machinegun } from "./Machinegun/Machinegun.js";
import { Cannon } from "./Cannon/Cannon.js";

const types = {
  machinegun: Machinegun,
  cannon: Cannon,
};

export function createWeapon(type, x, y) {
  const WeaponClass = types[type];
  if (!WeaponClass) {
    console.warn(`Неизвестный тип пушки: ${type}`);
    return null; // Или можно создать базовую, но базовая не умеет стрелять
  }
  return new WeaponClass(x, y);
}
