import type { CatalogCar } from "../api";

export function catalogLabel(car: CatalogCar) {
  return [car.company, car.model, car.trim].filter(Boolean).join(" ");
}