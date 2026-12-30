import { useState } from "react";
import type { Car } from "../../../entities/car/types";
import type { CarDraft } from "../types";

export function useCarDraft(car?: Car) {
  const [draft, setDraft] = useState<CarDraft>({
    manufacturer: car?.id === "1" ? "فولکس‌واگن" : car?.id === "2" ? "پورشه" : "",
    model: car?.id === "1" ? "گلف GTI" : car?.id === "2" ? "۹۱۱ کاررا" : car?.name || "",
    year: car?.year || "",
    gearbox: car?.gear || "",
    title: car?.name || "",
    color: car?.color || "",
    mileage: car?.km || "",
    plate: car?.plate || "",
    code: car?.code || "",
    garage: "شخصی",
  });
  const updateField = (field: keyof CarDraft, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));
  return { draft, updateField };
}
