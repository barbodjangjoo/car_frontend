import { Link } from "react-router-dom";
import { ArrowUpLeft } from "lucide-react";
import { Brand } from "../../shared/ui/Brand";

export function MarketingFooter() {
  return (
    <footer>
      <Brand />
      <span>برای تمام کیلومترهایی که پیش رو داریم.</span>
      <Link to="/garage">
        شروع یک مسیر تازه <ArrowUpLeft size={17} />
      </Link>
      <small>خانه خودرو · نسخهٔ نمایشی طراحی رابط کاربری</small>
    </footer>
  );
}
