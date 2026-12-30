import { ArrowLeft } from "lucide-react";
import { Brand } from "../shared/ui/Brand";
import { Button } from "../shared/ui/Button";

export function NotFoundPage() {
  return (
    <div className="not-found">
      <Brand />
      <span>404</span>
      <h1>این مسیر به جایی نمی‌رسه.</h1>
      <p>بیا به مسیر اصلی برگردیم.</p>
      <Button to="/">
        بازگشت به خانه <ArrowLeft size={18} />
      </Button>
    </div>
  );
}
