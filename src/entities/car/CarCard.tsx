import { Link } from "react-router-dom";
import { ArrowUpLeft, Gauge } from "lucide-react";
import type { Car } from "./types";

export function CarCard({ car }: { car: Car }) {
  return (
    <Link to={`/garage/${car.id}`} className="car-card">
      <div className="car-card-image">
        <img src={car.image} alt={car.name} />
        <span className="car-type">{car.kind}</span>
        <span className="car-arrow">
          <ArrowUpLeft size={19} />
        </span>
      </div>
      <div className="car-card-body">
        <span className="latin">{car.en}</span>
        <h3>{car.name}</h3>
        <p>
          {car.year} <i /> {car.color}
        </p>
        <div className="car-card-stats">
          <span>
            <Gauge size={17} />
            {car.km} <small>کیلومتر</small>
          </span>
          <span>{car.gear}</span>
        </div>
      </div>
    </Link>
  );
}
