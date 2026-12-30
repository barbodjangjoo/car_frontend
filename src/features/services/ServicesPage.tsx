import { useState } from "react";
import { Link } from "react-router-dom";
import { Wrench, Plus, ChevronLeft } from "lucide-react";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Button } from "../../shared/ui/Button";
import { ServiceSummary } from "./components/ServiceSummary";
import { ServiceList } from "../../entities/service/ServiceList";
import { services } from "../../entities/service/fixtures";

export function ServicesPage() {
  const [filter, setFilter] = useState("همه سرویس‌ها");
  return (
    <>
      <PageHeading
        title="سوابق سرویس"
        description="تاریخچهٔ تمام مراقبت‌هایی که به خودروهایت هدیه دادی."
        action={
          <Button to="/garage/1/services/new">
            <Plus size={18} /> ثبت سرویس
          </Button>
        }
      />
      <ServiceSummary />
      <div className="toolbar">
        <h2>تاریخچهٔ سرویس‌ها</h2>
        <select
          aria-label="فیلتر سرویس"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>همه سرویس‌ها</option>
          <option>تعویض روغن و فیلتر</option>
        </select>
      </div>
      {filter === "همه سرویس‌ها" ? (
        <ServiceList records={services} />
      ) : (
        <div className="surface">
          <Link className="service-row" to="/garage/1/services/1">
            <Wrench />
            <b>{services[0].name}</b>
            <span>{services[0].date}</span>
            <ChevronLeft />
          </Link>
        </div>
      )}
    </>
  );
}
