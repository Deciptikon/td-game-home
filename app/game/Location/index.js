import { Location } from "./Location.js";
import { IceLocation } from "./IceLocation/IceLocation.js";
import { ForestLocation } from "./ForestLocation/ForestLocation.js";

const types = {
  ice: IceLocation,
  forest: ForestLocation,
};

export function createLocation(config) {
  const type = config?.location?.type;
  const LocationClass = types[type];

  if (!LocationClass) {
    console.warn(`Неизвестная локация: ${type}, используем базовую`);
    return new Location(config);
  }

  return new LocationClass(config);
}
