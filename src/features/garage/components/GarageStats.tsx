import { CarFront, Gauge, Wrench, Users } from "lucide-react";

export function GarageStats() {
  return (
    <div className="stats-row">
      {[
        { icon: CarFront, value: "۳", label: "خودرو در گاراژ" },
        { icon: Wrench, value: "۱۲", label: "سرویس ثبت‌شده" },
        { icon: Gauge, value: "۱۲۳٬۴۰۰", label: "کیلومتر خاطره" },
        { icon: Users, value: "۴", label: "همراه در خانواده" },
      ].map(({ icon: Icon, value, label }) => {
        return (
          <div className="stat" key={label}>
            <Icon size={22} />
            <div>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
