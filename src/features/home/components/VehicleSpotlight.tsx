import { ArrowLeft } from "lucide-react";
import { Button } from "../../../shared/ui/Button";

export function VehicleSpotlight() {
  return (
    <section className="spotlight reveal">
      <div className="spotlight-image">
        <img src="/hero-car.jpg" loading="lazy" alt="فولکس‌واگن گلف سفید در گاراژ" />
        <span>THE EVERYDAY ICON.</span>
      </div>
      <div className="spotlight-copy">
        <span className="eyebrow">برای روزمره‌ها. برای رؤیاها.</span>
        <h2>
          از هاچ‌بک شهری
          <br />
          تا <em>اسپرتِ رؤیایی.</em>
        </h2>
        <p>
          هر چه می‌رانی، اینجا جایش هست.
          <br />
          خودروی موردعلاقه‌ات را پیدا کن و داستان گاراژت را بساز.
        </p>
        <div className="spec-line">
          <span>هاچ‌بک</span>
          <span>سدان</span>
          <span>اسپرت</span>
          <span>کراس‌اوور</span>
        </div>
        <Button to="/catalog" secondary>
          کشف دنیای خودرو <ArrowLeft size={18} />
        </Button>
      </div>
    </section>
  );
}
