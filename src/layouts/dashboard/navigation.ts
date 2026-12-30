import { CarFront, Wrench, Users, Settings2, LayoutDashboard } from "lucide-react";

export const nav = [
  { to: "/garage", label: "گاراژ من", icon: LayoutDashboard },
  { to: "/services", label: "سوابق سرویس", icon: Wrench },
  { to: "/household", label: "خانواده من", icon: Users },
  { to: "/catalog", label: "کاتالوگ خودرو", icon: CarFront },
  { to: "/profile", label: "حساب کاربری", icon: Settings2 },
];
