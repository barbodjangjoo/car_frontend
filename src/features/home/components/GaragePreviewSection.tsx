import { ArrowUpLeft, Wrench, CheckCircle2 } from "lucide-react";
import { Button } from "../../../shared/ui/Button";
import { Pill } from "../../../shared/ui/Pill";

export function GaragePreviewSection() {
  return (
    <section className="home-section reveal">
      <div className="section-title">
        <div>
          <span className="eyebrow">هر جزئیات، سر جای خودش</span>
          <h2>
            یک نگاه. <span>تمام گاراژ.</span>
          </h2>
        </div>
        <Button to="/garage" secondary>
          تجربهٔ گاراژ <ArrowUpLeft size={18} />
        </Button>
      </div>
      <div className="preview-panel">
        <div className="preview-info">
          <Pill green>گاراژ نمونه</Pill>
          <h3>فولکس‌واگن گلف GTI</h3>
          <p>سفید صدفی / مدل ۲۰۱۹</p>
          <div className="preview-number">
            ۴۲٬۸۰۰ <small>کیلومتر، همراه تو</small>
          </div>
          <div className="mini-service">
            <Wrench />
            <div>
              <b>آخرین سرویس</b>
              <span>تعویض روغن و فیلتر · ۲۵ آذر</span>
            </div>
            <CheckCircle2 className="green-text" />
          </div>
        </div>
        <img src="/hero-car.jpg" loading="lazy" alt="نمای جلو گلف GTI" />
      </div>
    </section>
  );
}
