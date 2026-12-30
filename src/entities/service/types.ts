import { type LucideIcon } from "lucide-react";

export interface ServiceRecord {
  id: string;
  carId: string;
  name: string;
  car: string;
  date: string;
  km: string;
  cost: string;
  icon: LucideIcon;
}
