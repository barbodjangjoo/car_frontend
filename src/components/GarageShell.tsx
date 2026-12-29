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
      <div className="bottom-nav-dock">
        <nav className="bottom-nav bottom-nav--glass" aria-label="ناوبری اصلی">
          <NavLink to="/garage">
            <Car size={18} strokeWidth={1.5} aria-hidden />
            <span>خودروها</span>
          </NavLink>
          <NavLink to="/household">
            <House size={18} strokeWidth={1.5} aria-hidden />
            <span>خانوار</span>
          </NavLink>
          <NavLink to="/mechanics">
            <Wrench size={18} strokeWidth={1.5} aria-hidden />
            <span>تعمیرگاه</span>
          </NavLink>
          <NavLink to="/profile">
            <UserRound size={18} strokeWidth={1.5} aria-hidden />
            <span>پروفایل</span>
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
