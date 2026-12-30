import { ArrowLeft, Users } from "lucide-react";
import { Button } from "../../../shared/ui/Button";

export function FamilyCallout() {
  return (
    <div className="family-banner">
      <Users size={30} />
      <div>
        <h3>یک گاراژ برای تمام خانواده</h3>
        <p>خودروها و تجربهٔ نگهداری را با خانواده همراه کن.</p>
      </div>
      <Button to="/household" secondary>
        مشاهدهٔ خانواده <ArrowLeft size={17} />
      </Button>
    </div>
  );
}
