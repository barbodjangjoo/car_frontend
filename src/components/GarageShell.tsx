import type { ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Car, House, LogOut, UserRound, Wrench } from "lucide-react";
import { useAuth } from "../auth";

type GarageShellProps = {
  children: ReactNode;
};

export function GarageShell({ children }: GarageShellProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function onLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="garage">
      <aside className="sidebar">
        <p className="side-label">خانه</p>
        <NavLink to="/garage" className="side-link">
          <Car />
          خودروها
        </NavLink>
        <NavLink to="/household" className="side-link">
          <House />
          خانوار
        </NavLink>
        <NavLink to="/mechanics" className="side-link">
          <Wrench />
          تعمیرگاه‌ها
        </NavLink>
        <p className="side-label">حساب</p>
        <NavLink to="/profile" className="side-link">
          <UserRound />
          پروفایل
        </NavLink>
        <button className="side-link side-btn" type="button" onClick={onLogout}>
          <LogOut />
          خروج
        </button>
      </aside>
      {children}
      <nav className="bottom-nav">
        <NavLink to="/garage">
          <Car size={16} strokeWidth={1.5} />
          خودروها
        </NavLink>
        <NavLink to="/household">
          <House size={16} strokeWidth={1.5} />
          خانوار
        </NavLink>
        <NavLink to="/mechanics">
          <Wrench size={16} strokeWidth={1.5} />
          تعمیرگاه
        </NavLink>
        <NavLink to="/profile">
          <UserRound size={16} strokeWidth={1.5} />
          پروفایل
        </NavLink>
      </nav>
    </div>
  );
}
