import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { EmptyState } from "../../shared/ui/EmptyState";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Button } from "../../shared/ui/Button";
import { MemberList } from "./components/MemberList";
import { members } from "./fixtures";
import { cars } from "../../entities/car/fixtures";
import { CarCard } from "../../entities/car/CarCard";
import { Dialog } from "../../shared/ui/Dialog";

type HouseholdDialog = { type: "invite" } | { type: "member"; name: string } | null;
export function HouseholdDetailPage() {
  const { householdId } = useParams();
  const [dialog, setDialog] = useState<HouseholdDialog>(null);
  if (householdId !== "1")
    return <EmptyState title="خانواده پیدا نشد" text="به فهرست خانواده‌ها برگردید." />;
  return (
    <>
      <PageHeading
        title="خانواده رضایی"
        description="خودروها و همراهان یک مسیر مشترک."
        action={
          <Button onClick={() => setDialog({ type: "invite" })}>
            <Plus size={18} /> دعوت عضو
          </Button>
        }
      />
      <MemberList
        members={members}
        onManage={(name) => setDialog({ type: "member", name })}
      />
      <div className="section-title compact">
        <h2>خودروهای خانواده</h2>
        <Link to="/garage" className="text-link">
          مشاهدهٔ گاراژ <ArrowLeft size={16} />
        </Link>
      </div>
      <div className="car-grid">
        {cars.map((car) => (
          <CarCard car={car} key={car.id} />
        ))}
      </div>
      {dialog && (
        <Dialog
          title={dialog.type === "invite" ? "دعوت عضو جدید" : "مدیریت " + dialog.name}
          onClose={() => setDialog(null)}
        >
          <p>
            {dialog.type === "invite"
              ? "لینک دعوت یک‌بارمصرف پس از اتصال ساخته می‌شود. در این نسخه دعوتی ارسال نمی‌شود."
              : "کنترل دسترسی و حذف عضو پس از اتصال فعال خواهد شد."}
          </p>
          <Button onClick={() => setDialog(null)}>متوجه شدم</Button>
        </Dialog>
      )}
    </>
  );
}
