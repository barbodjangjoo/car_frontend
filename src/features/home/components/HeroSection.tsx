import { ArrowLeft, ArrowDown, ShieldCheck } from "lucide-react";
import { Button } from "../../../shared/ui/Button";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-photo">
        <picture>
          <source media="(min-width: 601px)" srcSet="/hero-desktop.png" />
          <img
            src="/red-drive.jpg"
            alt="خودروی اسپرت مشکی در مسیر نورهای قرمز"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <span className="photo-caption">
          DRIVEN BY PASSION. <span>01 / 03</span>
        </span>
      </div>
      <div className="hero-copy">
        <span className="eyebrow">
          <i /> برای آن‌هایی که عاشق رانندگی‌اند
        </span>
        <h1>
          فقط یک ماشین نیست.
          <br />
          <em>بخشی از توئه.</em>
        </h1>
        <p>
          از اولین استارت تا هر کیلومترِ بعدی.
          <br />
          خودروها، سرویس‌ها و خاطره‌های مسیر را در گاراژ شخصی‌ات کنار هم نگه دار.
        </p>
        <div className="hero-actions">
          <Button to="/garage">
            وارد گاراژ من شو <ArrowLeft size={20} />
          </Button>
          <a className="text-link" href="#experience">
            کشف تجربه <ArrowDown size={17} />
          </a>
        </div>
        <div className="hero-bottom">
          <span>
            <ShieldCheck size={18} /> همه‌چیز، در یک خانه
          </span>
          <span>YOUR CAR. YOUR WORLD.</span>
        </div>
      </div>
      <span className="hero-watermark" aria-hidden="true">
        DRIVE.
      </span>
    </section>
  );
}
