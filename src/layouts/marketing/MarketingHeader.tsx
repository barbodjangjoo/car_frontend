import { useId, useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowUpLeft, X, Menu } from "lucide-react";
import { Brand } from "../../shared/ui/Brand";
import { Button } from "../../shared/ui/Button";

export function MarketingHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  return (
    <header className="site-header">
      <Brand />
      <nav id={menuId} className={open ? "open" : ""}>
        <NavLink onClick={() => setOpen(false)} to="/" end>
          خانه
        </NavLink>
        <NavLink onClick={() => setOpen(false)} to="/garage">
          گاراژ من
        </NavLink>
        <NavLink onClick={() => setOpen(false)} to="/catalog">
          دنیای خودرو
        </NavLink>
        <NavLink onClick={() => setOpen(false)} to="/household">
          گاراژ خانواده
        </NavLink>
      </nav>
      <Button to="/login" secondary>
        ورود / ثبت‌نام <ArrowUpLeft size={17} />
      </Button>
      <button
        className="icon-btn mobile-menu"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="فهرست"
        aria-expanded={open}
        aria-controls={menuId}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
