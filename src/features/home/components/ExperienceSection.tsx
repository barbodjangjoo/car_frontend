import { Link } from "react-router-dom";
import { ArrowUpLeft, CarFront, Wrench, Users } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="home-section reveal">
      <div className="section-title">
        <div>
          <span className="eyebrow">فراتر از یک گاراژ</span>
          <h2>
            حواست به جاده.
            <br />
            <span>خیالت از خودرو راحت.</span>
          </h2>
        </div>
        <p>
          جزئیات کوچک، تفاوت‌های بزرگ می‌سازند.
          <br />
          یک فضای اختصاصی برای هر چیزی که به خودروی تو مربوط است.
        </p>
      </div>
      <div className="feature-grid">
        {[
          {
            n: "01",
            icon: CarFront,
            title: "گاراژ، به سبک خودت",
            text: "هر خودرو یک داستان دارد. مشخصات، کارکرد و تمام جزئیاتش را یک‌جا ببین.",
            to: "/garage",
          },
          {
            n: "02",
            icon: Wrench,
            title: "یک قدم جلوتر از استهلاک",
            text: "از تعویض روغن تا سرویس کامل؛ تاریخچهٔ مراقبت و هزینه‌های خودرو همیشه همراهت.",
            to: "/services",
          },
          {
            n: "03",
            icon: Users,
            title: "عشق به خودرو، خانوادگی",
            text: "خودروهای خانواده و اعضای گاراژ را در یک فضای مشترک کنار هم داشته باش.",
            to: "/household",
          },
        ].map((f) => (
          <Link className="feature-card" to={f.to} key={f.n}>
            <div className="feature-top">
              <f.icon />
              <span>{f.n}</span>
            </div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <span className="feature-link">
              بیشتر ببین <ArrowUpLeft size={19} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
