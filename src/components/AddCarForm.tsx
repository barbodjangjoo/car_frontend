import { type FormEvent, useEffect, useMemo, useState } from "react";
import { createUserCar, getCatalogCars, type CatalogCar } from "../api";
import { catalogLabel } from "../lib/catalog";
import { rankBySearch, uniqueRanked } from "../lib/textMatch";
import { CatalogSearchField } from "./CatalogSearchField";
import { SelectField } from "./SelectField";

type AddCarFormProps = {
  adderRole?: string;
  onCancel: () => void;
  onCreated: () => void;
};

export function AddCarForm({ adderRole, onCancel, onCreated }: AddCarFormProps) {
  const [catalog, setCatalog] = useState<CatalogCar[]>([]);
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("");
  const [model, setModel] = useState("");
  const [carId, setCarId] = useState("");
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("");
  const [mileage, setMileage] = useState("0");
  const [modelYear, setModelYear] = useState("");
  const [plate, setPlate] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    getCatalogCars()
      .then(setCatalog)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "فهرست خودروها بارگذاری نشد");
      });
  }, []);

  const rankedCatalog = useMemo(() => {
    if (!query.trim()) {
      return catalog;
    }
    return rankBySearch(catalog, catalogLabel, query);
  }, [catalog, query]);

  const companies = useMemo(() => {
    return uniqueRanked(rankedCatalog.map((item) => item.company));
  }, [rankedCatalog]);

  const models = useMemo(() => {
    return uniqueRanked(
      rankedCatalog
        .filter((item) => item.company === company)
        .map((item) => item.model),
    );
  }, [rankedCatalog, company]);

  const trims = useMemo(() => {
    return rankedCatalog.filter(
      (item) => item.company === company && item.model === model,
    );
  }, [rankedCatalog, company, model]);

  function resetSelection() {
    setCompany("");
    setModel("");
    setCarId("");
  }

  function applyCatalogCar(car: CatalogCar) {
    setCompany(car.company);
    setModel(car.model);
    setCarId(car.id);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!carId) {
      setError("خودرو را از فهرست انتخاب کنید");
      return;
    }
    setPending(true);
    try {
      await createUserCar({
        car: carId,
        title: title.trim() || undefined,
        color: color.trim(),
        mileage: Number(mileage) || 0,
        model_year: Number(modelYear),
        plate_number: plate.trim(),
      });
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "افزودن خودرو انجام نشد");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="profile-card" onSubmit={onSubmit}>
      <h2 className="card-title">افزودن خودرو</h2>
      {adderRole ? (
        <p className="hint">این خودرو با نقش {adderRole} در خانه شما ثبت می‌شود</p>
      ) : null}
      <div className="field">
        <CatalogSearchField
          id="car-search"
          catalog={catalog}
          value={query}
          onChange={(next) => {
            setQuery(next);
            resetSelection();
          }}
          onPick={(car) => {
            setQuery(catalogLabel(car));
            applyCatalogCar(car);
          }}
        />
      </div>
      <SelectField
        label="شرکت"
        id="car-company"
        value={company}
        placeholder="انتخاب شرکت"
        onChange={(next) => {
          setCompany(next);
          setModel("");
          setCarId("");
        }}
        options={[
          { value: "", label: "انتخاب شرکت" },
          ...companies.map((item) => ({ value: item, label: item })),
        ]}
      />
      <div className="field-row">
        <SelectField
          label="مدل"
          id="car-model"
          value={model}
          placeholder="انتخاب مدل"
          disabled={!company}
          onChange={(next) => {
            setModel(next);
            setCarId("");
          }}
          options={[
            { value: "", label: "انتخاب مدل" },
            ...models.map((item) => ({ value: item, label: item })),
          ]}
        />
        <SelectField
          label="تیپ"
          id="car-trim"
          value={carId}
          placeholder="انتخاب تیپ"
          disabled={!model}
          onChange={setCarId}
          options={[
            { value: "", label: "انتخاب تیپ" },
            ...trims.map((item) => ({
              value: item.id,
              label: item.trim || "بدون تیپ",
            })),
          ]}
        />
      </div>
      <div className="field">
        <label htmlFor="car-title">نام خودرو</label>
        <input
          id="car-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="car-year">سال</label>
          <input
            id="car-year"
            dir="ltr"
            inputMode="numeric"
            value={modelYear}
            onChange={(event) => setModelYear(event.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="car-mileage">کارکرد</label>
          <input
            id="car-mileage"
            dir="ltr"
            inputMode="numeric"
            value={mileage}
            onChange={(event) => setMileage(event.target.value)}
          />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="car-color">رنگ</label>
          <input
            id="car-color"
            value={color}
            onChange={(event) => setColor(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="car-plate">پلاک</label>
          <input
            id="car-plate"
            dir="ltr"
            value={plate}
            onChange={(event) => setPlate(event.target.value)}
            required
          />
        </div>
      </div>
      {error ? <p className="error">{error}</p> : null}
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? "در حال ثبت" : "ثبت خودرو"}
        </button>
        <button className="btn btn-secondary" type="button" onClick={onCancel}>
          انصراف
        </button>
      </div>
    </form>
  );
}