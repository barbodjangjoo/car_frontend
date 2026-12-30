import { Link, NavLink } from "react-router-dom";
import { ChevronLeft, Settings2, LogOut, Smartphone } from "lucide-react";
import { Brand } from "../../shared/ui/Brand";
import { nav } from "./navigation";

export function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />
      <span className="nav-caption">فضای شخصی شما</span>
      <nav>
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to}>
            <n.icon size={20} />
            <span>{n.label}</span>
            <ChevronLeft size={15} />
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <Link to="/install">
          <Smartphone size={19} /> نصب اپلیکیشن
        </Link>
        <Link to="/">
          <LogOut size={18} /> بازگشت به خانه
        </Link>
        <div className="user-mini">
          <span className="avatar">آ</span>
          <div>
            <b>آرش رضایی</b>
            <small>حساب نمایشی</small>
          </div>
          <Link to="/profile" aria-label="تنظیمات پروفایل">
            <Settings2 size={18} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
