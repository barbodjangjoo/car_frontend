import { useState } from "react";
import { PageHeading } from "../../shared/ui/PageHeading";
import { FilterTabs } from "../../shared/ui/FilterTabs";
import { SearchField } from "../../shared/ui/SearchField";
import { cars } from "../../entities/car/fixtures";
import { CarCard } from "../../entities/car/CarCard";
import { EmptyState } from "../../shared/ui/EmptyState";

export function CatalogPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("همه");
  return (
    <>
      <PageHeading
        eyebrow="FIND YOUR NEXT OBSESSION"
        title="دنیای خودرو"
        description="از همراه همیشگی تا رؤیای بعدی؛ برای هر سلیقه یک خودرو."
      />
      <div className="catalog-banner">
        <span className="eyebrow">BUILT FOR THE DRIVE</span>
        <h2>
          هر مسیر،
          <br />
          یک شخصیت.
        </h2>
        <img src="/red-drive.jpg" alt="خودرو اسپرت مشکی" />
      </div>
      <div className="toolbar">
        <FilterTabs
          options={["همه", "هاچ‌بک", "اسپرت", "سدان"]}
          value={type}
          onChange={setType}
        />
        <SearchField
          value={q}
          onChange={setQ}
          label="جست‌وجوی خودرو"
          placeholder="برند یا مدل خودرو..."
        />
      </div>
      <div className="car-grid">
        {cars
          .filter((c) => (type === "همه" || c.kind === type) && c.name.includes(q))
          .map((c) => (
            <CarCard car={c} key={c.id} />
          ))}
        {!cars.some((c) => (type === "همه" || c.kind === type) && c.name.includes(q)) && (
          <EmptyState
            title="نتیجه‌ای پیدا نشد"
            text="فیلتر یا عبارت جست‌وجو را تغییر دهید."
          />
        )}
      </div>
    </>
  );
}
