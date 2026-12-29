import { useNavigate } from "react-router-dom";
import { personName, roleLabel, type Household } from "../api";

type HouseholdCardProps = {
  household: Household;
};

export function HouseholdCard({ household }: HouseholdCardProps) {
  const navigate = useNavigate();
  const displayName = household.name?.trim() || "خانه مشترک";
  const ownerMember = household.members.find((member) => member.role === "owner");
  const ownerLabel = ownerMember
    ? personName(ownerMember.first_name, ownerMember.last_name)
    : household.owner_phone_number;
  const memberCount = household.members.filter((member) => member.role !== "owner").length;

  return (
    <article
      className="garage-car-card garage-car-card--clickable"
      onClick={() => navigate(`/household/${household.id}`)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigate(`/household/${household.id}`);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <dl className="garage-car-card__meta">
        <div>
          <dt>نام خانه</dt>
          <dd>{displayName}</dd>
        </div>
        <div>
          <dt>نقش شما</dt>
          <dd>{roleLabel(household.my_role)}</dd>
        </div>
        <div>
          <dt>مالک</dt>
          <dd>{ownerLabel || "—"}</dd>
        </div>
        <div>
          <dt>اعضا</dt>
          <dd>{memberCount}</dd>
        </div>
      </dl>
    </article>
  );
}