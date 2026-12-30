import { Gauge, Wrench, ShieldCheck } from "lucide-react";
import type { ServiceRecord } from "./types";

export const services: readonly ServiceRecord[] = [
  {
    id: "1",
    carId: "1",
    name: "تعویض روغن و فیلتر",
    car: "فولکس‌واگن گلف",
    date: "۲۵ آذر ۱۴۰۵",
    km: "۴۲٬۰۰۰",
    cost: "۲٬۴۵۰٬۰۰۰",
    icon: Wrench,
  },
  {
    id: "2",
    carId: "2",
    name: "بررسی ترمز و تعویض لنت",
    car: "پورشه ۹۱۱",
    date: "۱۸ آذر ۱۴۰۵",
    km: "۱۲٬۰۰۰",
    cost: "۴٬۸۰۰٬۰۰۰",
    icon: ShieldCheck,
  },
  {
    id: "3",
    carId: "3",
    name: "سرویس دوره‌ای",
    car: "خودروی خانواده",
    date: "۱۰ آذر ۱۴۰۵",
    km: "۶۸٬۰۰۰",
    cost: "۱٬۸۵۰٬۰۰۰",
    icon: Gauge,
  },
];
