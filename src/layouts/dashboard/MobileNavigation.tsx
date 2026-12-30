import { NavLink } from "react-router-dom";
import { nav } from "./navigation";

export function MobileNavigation() {
  return (
    <nav className="mobile-bottom">
      {nav
        .filter((n) => n.to != "/catalog")
        .map((n) => (
          <NavLink key={n.to} to={n.to}>
            <n.icon size={21} />
            <span>{n.label}</span>
          </NavLink>
        ))}
    </nav>
  );
}
