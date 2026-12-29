import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { useAuth } from "../auth";
import { useTheme } from "../theme";

type TopbarProps = {
  overlay?: boolean;
};

export function Topbar({ overlay = false }: TopbarProps) {
  const [open, setOpen] = useState(false);
  const { signedIn, ready, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  function onLogout() {
    logout();
    setOpen(false);
    navigate("/login");
  }

  function goSearch() {
    setOpen(false);
    if (window.location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        document.querySelector(".home-search")?.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return;
    }
    document.querySelector(".home-search")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <header className={`topbar${overlay ? " topbar-overlay" : ""}`}>
        <Link to="/" className="brand">
          <span className="brand-mark">خ</span>
          خانه خودرو
        </Link>
        <div className="topbar-actions">
          <nav className="nav-links">
            <NavLink to="/">خانه</NavLink>
            {!ready ? null : signedIn ? (
              <>
                <NavLink to="/garage">گاراژ</NavLink>
                <NavLink to="/household">خانوار</NavLink>
                <NavLink to="/mechanics">تعمیرگاه‌ها</NavLink>
                <NavLink to="/profile">پروفایل</NavLink>
              </>
            ) : (
              <>
                <NavLink to="/mechanics">تعمیرگاه‌ها</NavLink>
                <NavLink to="/login" className="text-link">
                  ورود
                </NavLink>
              </>
            )}
            {!ready ? null : signedIn ? (
              <button className="btn btn-secondary" type="button" onClick={onLogout}>
                خروج
              </button>
            ) : (
              <Link to="/login" className="btn btn-primary">
                ورود با موبایل
              </Link>
            )}
          </nav>
          <button
            className="icon-btn"
            type="button"
            aria-label="جستجو"
            onClick={goSearch}
          >
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button
            className="icon-btn"
            type="button"
            aria-label={theme === "dark" ? "حالت روشن" : "حالت تیره"}
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <Sun size={18} strokeWidth={1.5} />
            ) : (
              <Moon size={18} strokeWidth={1.5} />
            )}
          </button>
          <button
            className="menu-btn"
            type="button"
            aria-label="منو"
            onClick={() => setOpen((value) => !value)}
          >
            <Menu size={18} strokeWidth={1.5} />
          </button>
        </div>
      </header>
      <nav className={`mobile-nav${open ? " open" : ""}${overlay ? " mobile-nav-overlay" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>
          خانه
        </Link>
        {signedIn ? (
          <>
            <Link to="/garage" onClick={() => setOpen(false)}>
              گاراژ
            </Link>
            <Link to="/household" onClick={() => setOpen(false)}>
              خانوار
            </Link>
            <Link to="/mechanics" onClick={() => setOpen(false)}>
              تعمیرگاه‌ها
            </Link>
            <Link to="/profile" onClick={() => setOpen(false)}>
              پروفایل
            </Link>
            <button type="button" onClick={onLogout}>
              خروج
            </button>
          </>
        ) : (
          <>
            <Link to="/mechanics" onClick={() => setOpen(false)}>
              تعمیرگاه‌ها
            </Link>
            <Link to="/login" onClick={() => setOpen(false)}>
              ورود
            </Link>
          </>
        )}
      </nav>
    </>
  );
}
