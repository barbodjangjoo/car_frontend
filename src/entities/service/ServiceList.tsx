import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import type { ServiceRecord } from "./types";

export function ServiceList({ records }: { records: readonly ServiceRecord[] }) {
  return (
    <div className="service-list">
      {records.map((s) => (
        <Link
          key={s.id}
          to={`/garage/${s.carId}/services/${s.id}`}
          className="service-row"
        >
          <span className="service-icon">
            <s.icon size={22} />
          </span>
          <div>
            <b>{s.name}</b>
            <small>{s.car}</small>
          </div>
          <span>{s.date}</span>
          <span className="cost">
            {s.cost}
            <small>تومان</small>
          </span>
          <ChevronLeft size={18} />
        </Link>
      ))}
    </div>
  );
}
