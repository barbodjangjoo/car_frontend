import { CarFront, Wrench, Users, Smartphone } from "lucide-react";
import { Button } from "../../../shared/ui/Button";
import { Brand } from "../../../shared/ui/Brand";

export function InstallBanner() {
  return (
    <section className="install-banner reveal">
      <div>
        <span className="eyebrow">همیشه همراهت</span>
        <h2>گاراژت، توی جیبت.</h2>
        <p>تجربهٔ خانه خودرو را به صفحهٔ اصلی گوشی‌ات بیاور.</p>
        <Button to="/install">
          راهنمای نصب اپلیکیشن <Smartphone size={19} />
        </Button>
      </div>
      <div className="phone-mock">
        <div className="phone-notch" />
        <Brand />
        <p>خوش اومدی، آرش</p>
        <h3>امروز کجا می‌ریم؟</h3>
        <img src="/red-drive.jpg" alt="پیش‌نمایش گاراژ روی گوشی" loading="lazy" />
        <div className="phone-nav">
          <CarFront />
          <Wrench />
          <Users />
        </div>
      </div>
    </section>
  );
}
