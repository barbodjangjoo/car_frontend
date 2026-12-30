import { Link } from "react-router-dom";
import { CarFront } from "lucide-react";

export function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-icon">
        <CarFront size={25} />
      </span>
      <span>
        خانه خودرو<small>CAR HOUSE</small>
      </span>
    </Link>
  );
}
