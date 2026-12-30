import { Link } from "react-router-dom";
import { ChevronLeft, Bell } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="panel-top">
      <span>
        خانه خودرو <ChevronLeft size={14} /> فضای شخصی
      </span>
      <div>
        <span className="date">چهارشنبه، ۹ دی ۱۴۰۵</span>
        <Link className="icon-btn" to="/notifications" aria-label="اعلان‌ها">
          <Bell size={20} />
          <i />
        </Link>
        <Link className="avatar small" to="/profile">
          آ
        </Link>
      </div>
    </header>
  );
}
