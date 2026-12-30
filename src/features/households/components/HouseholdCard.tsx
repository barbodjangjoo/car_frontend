import { Link } from "react-router-dom";
import { ArrowUpLeft, Users } from "lucide-react";
import { Pill } from "../../../shared/ui/Pill";
import { members } from "../fixtures";

export function HouseholdCard() {
  return (
    <Link className="household-card" to="/household/1">
      <div className="family-symbol">
        <Users size={40} />
      </div>
      <div>
        <Pill>مدیر خانواده</Pill>
        <h2>خانواده رضایی</h2>
        <p>
          ۴ عضو <i /> ۳ خودرو
        </p>
        <div className="avatars">
          {members.map((member) => (
            <span key={member.id}>{member.initial}</span>
          ))}
        </div>
      </div>
      <ArrowUpLeft />
    </Link>
  );
}
