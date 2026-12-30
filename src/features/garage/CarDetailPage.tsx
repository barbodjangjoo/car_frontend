import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Gauge, Plus, ChevronLeft, Settings2, Fuel, Trash2, Pencil } from "lucide-react";
import { cars } from "../../entities/car/fixtures";
import { EmptyState } from "../../shared/ui/EmptyState";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Button } from "../../shared/ui/Button";
import { Pill } from "../../shared/ui/Pill";
import { FilterTabs } from "../../shared/ui/FilterTabs";
import { ServiceList } from "../../entities/service/ServiceList";
import { services } from "../../entities/service/fixtures";
import { Dialog } from "../../shared/ui/Dialog";

export function CarDetailPage() {
  const { carId } = useParams();
  const c = cars.find((car) => car.id === carId);
  const [tab, setTab] = useState("سرویس‌ها");
  const [remove, setRemove] = useState(false);
  if (!c)
    return (
      <EmptyState
        title="خودرو پیدا نشد"
        text="از گاراژ، یک خودروی موجود را انتخاب کنید."
      />
    );
  return (
    <>
      <Link to="/garage" className="back-link">
        گاراژ من <ChevronLeft size={15} /> {c.name}
      </Link>
      <PageHeading
        title={c.name}
        description={`${c.en} / ${c.year}`}
        action={
          <>
            <Button to={`/garage/${c.id}/edit`} secondary>
              <Pencil size={17} /> ویرایش
            </Button>
            <button
              className="icon-btn"
              aria-label="حذف خودرو"
              onClick={() => setRemove(true)}
            >
              <Trash2 size={19} />
            </button>
          </>
        }
      />
      <div className="detail-hero">
        <img src={c.image} alt={c.name} />
        <div>
          <Pill>خودروی شخصی</Pill>
          <h2>{c.name}</h2>
          <p>
            {c.color} · مدل {c.year}
          </p>
          <div className="license-plate">
            <span>
              ایران
              <br />
              {c.code}
            </span>
            <b>{c.plate}</b>
            <i>
              IR
              <br />
              IRAN
            </i>
          </div>
          <div className="detail-specs">
            <div>
              <Gauge />
              <b>{c.km}</b>
              <span>کیلومتر کارکرد</span>
            </div>
            <div>
              <Settings2 />
              <b>{c.gear}</b>
              <span>نوع گیربکس</span>
            </div>
            <div>
              <Fuel />
              <b>۵۰ لیتر</b>
              <span>ظرفیت باک · نمونه</span>
            </div>
          </div>
        </div>
      </div>
      <div className="toolbar">
        <FilterTabs
          options={["سرویس‌ها", "مشخصات خودرو"]}
          value={tab}
          onChange={setTab}
        />
        <Button to={`/garage/${c.id}/services/new`}>
          <Plus size={17} /> ثبت سرویس
        </Button>
      </div>
      {tab === "سرویس‌ها" ? (
        <ServiceList records={services.filter((record) => record.carId === c.id)} />
      ) : (
        <div className="surface info-grid">
          {[
            ["برند", c.en.split(" ")[0]],
            ["مدل", c.name],
            ["سال ساخت", c.year],
            ["رنگ بدنه", c.color],
            ["کارکرد", c.km + " کیلومتر"],
            ["مالکیت", "شخصی"],
          ].map(([a, b]) => (
            <div key={a}>
              <span>{a}</span>
              <b>{b}</b>
            </div>
          ))}
        </div>
      )}
      {remove && (
        <Dialog title="حذف خودرو از گاراژ" onClose={() => setRemove(false)}>
          <p>این فقط پیش‌نمایش پنجرهٔ تأیید حذف است. در این نسخه خودرویی حذف نمی‌شود.</p>
          <div className="modal-actions">
            <Button onClick={() => setRemove(false)}>متوجه شدم</Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
