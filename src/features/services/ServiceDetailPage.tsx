import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, Pencil } from "lucide-react";
import { services } from "../../entities/service/fixtures";
import { EmptyState } from "../../shared/ui/EmptyState";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Button } from "../../shared/ui/Button";
import { Dialog } from "../../shared/ui/Dialog";

export function ServiceDetailPage() {
  const { carId, serviceId } = useParams();
  const s = services.find((record) => record.id === serviceId && record.carId === carId);
  const [modal, setModal] = useState(false);
  if (!s) return <EmptyState title="سرویس پیدا نشد" text="به فهرست سرویس‌ها برگردید." />;
  return (
    <>
      <Link to="/services" className="back-link">
        سرویس‌ها <ChevronLeft size={16} /> جزئیات
      </Link>
      <PageHeading
        title={s.name}
        description={s.car}
        action={
          <Button onClick={() => setModal(true)} secondary>
            <Pencil size={17} /> ویرایش / حذف
          </Button>
        }
      />
      <div className="receipt surface">
        <span className="service-icon">
          <s.icon />
        </span>
        <h2>{s.name}</h2>
        <p>سابقهٔ سرویس · نمونهٔ نمایشی</p>
        <div className="info-grid">
          {[
            ["خودرو", s.car],
            ["تاریخ", s.date],
            ["کارکرد", s.km + " کیلومتر"],
            ["هزینه", s.cost + " تومان"],
          ].map(([a, b]) => (
            <div key={a}>
              <span>{a}</span>
              <b>{b}</b>
            </div>
          ))}
        </div>
        <div className="note">
          <b>یادداشت</b>
          <p>روغن موتور و فیلترها تعویض شدند. سطح مایعات و وضعیت کلی خودرو بررسی شد.</p>
        </div>
      </div>
      {modal && (
        <Dialog title="مدیریت سرویس" onClose={() => setModal(false)}>
          <p>در نسخهٔ متصل می‌توانید این سابقه را ویرایش یا حذف کنید.</p>
          <Button to={`/garage/${s.carId}/services/new`}>
            مشاهدهٔ فرم ویرایش <Pencil size={16} />
          </Button>
        </Dialog>
      )}
    </>
  );
}
