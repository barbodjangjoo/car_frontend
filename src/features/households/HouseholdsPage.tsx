import { useState } from "react";
import { Plus, Share2 } from "lucide-react";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Button } from "../../shared/ui/Button";
import { HouseholdCard } from "./components/HouseholdCard";
import { CreateHouseholdDialog } from "./components/CreateHouseholdDialog";

export function HouseholdsPage() {
  const [creating, setCreating] = useState(false);
  return (
    <>
      <PageHeading
        title="گاراژ خانواده"
        description="مسیرهای مشترک، مراقبت‌های مشترک."
        action={
          <Button onClick={() => setCreating(true)}>
            <Plus size={18} /> خانواده جدید
          </Button>
        }
      />
      <HouseholdCard />
      <div className="family-banner">
        <Share2 />
        <div>
          <h3>دعوت‌نامه داری؟</h3>
          <p>قبل از پیوستن، مشخصات خانواده را ببین.</p>
        </div>
        <Button to="/households/join/demo" secondary>
          مشاهدهٔ دعوت نمونه
        </Button>
      </div>
      {creating && <CreateHouseholdDialog onClose={() => setCreating(false)} />}
    </>
  );
}
