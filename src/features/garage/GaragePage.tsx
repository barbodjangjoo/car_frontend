import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { cars } from "../../entities/car/fixtures";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Button } from "../../shared/ui/Button";
import { GarageStats } from "./components/GarageStats";
import { FilterTabs } from "../../shared/ui/FilterTabs";
import { SearchField } from "../../shared/ui/SearchField";
import { CarCard } from "../../entities/car/CarCard";
import { EmptyState } from "../../shared/ui/EmptyState";
import { ServiceList } from "../../entities/service/ServiceList";
import { services } from "../../entities/service/fixtures";
import { FamilyCallout } from "./components/FamilyCallout";

export function GaragePage() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("همه خودروها");
  const list = cars.filter(
    (c) =>
      (c.name.includes(q) || c.en.toLowerCase().includes(q.toLowerCase())) &&
      (tab !== "خانواده" || c.id === "3"),
  );
  return (
    <>
      <PageHeading
        eyebrow="YOUR PERSONAL GARAGE"
        title="گاراژ من"
        description="هر خودرو، یک داستان. همهٔ داستان‌ها اینجا هستند."
        action={
          <Button to="/garage/new">
            <Plus size={19} /> افزودن خودرو
          </Button>
        }
      />
      <GarageStats />
      <div className="toolbar">
        <FilterTabs options={["همه خودروها", "خانواده"]} value={tab} onChange={setTab} />
        <SearchField
          value={q}
          onChange={setQ}
          label="جست‌وجوی خودرو"
          placeholder="برند یا مدل خودرو..."
        />
      </div>
      <div className="car-grid">
        {list.map((c) => (
          <CarCard key={c.id} car={c} />
        ))}
        {!list.length && (
          <EmptyState title="خودرویی پیدا نشد" text="نام دیگری را جست‌وجو کنید." />
        )}
      </div>
      <div className="section-title compact">
        <h2>آخرین مراقبت‌ها</h2>
        <Link to="/services" className="text-link">
          همهٔ سرویس‌ها <ArrowLeft size={17} />
        </Link>
      </div>
      <ServiceList records={services} />
      <FamilyCallout />
    </>
  );
}
