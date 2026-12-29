import { type FormEvent, useEffect, useMemo, useState } from "react";
import { createUserCar, getCatalogCars, type CatalogCar } from "../api";
import { catalogLabel } from "../lib/catalog";
import { rankBySearch, uniqueRanked } from "../lib/textMatch";
import { normalizeDigits } from "../lib/phone";
import { isPlateComplete, platePartsToApi, type PlateParts } from "../lib/plate";
import { CatalogSearchField } from "./CatalogSearchField";
import { EMPTY_PLATE, PlateInput } from "./PlateInput";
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
  const [plate, setPlate] = useState<PlateParts>(EMPTY_PLATE);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    getCatalogCars()
      .then(setCatalog)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "فهرست خودروها بارگذاری نشد");
      });
  }, []);

  const selectedCatalogCar = useMemo(() => {
    return catalog.find((item) => item.id === carId) ?? null;
  }, [catalog, carId]);

  const companies = useMemo(() => {
    const pool = query.trim()
      ? rankBySearch(catalog, catalogLabel, query)
      : catalog;
    const list = uniqueRanked(pool.map((item) => item.company));
    if (company && !list.includes(company)) {
      return [company, ...list];
    }
    return list;
  }, [catalog, query, company]);

  const models = useMemo(() => {
    if (!company) {
      return [];
    }
    const pool = catalog.filter((item) => item.company === company);
    const ranked = query.trim() ? rankBySearch(pool, catalogLabel, query) : pool;
    const list = uniqueRanked(ranked.map((item) => item.model));
    if (model && !list.includes(model)) {
      return [model, ...list];
    }
    return list;
  }, [catalog, query, company, model]);

  const trims = useMemo(() => {
    if (!company || !model) {
      return [];
    }
    const pool = catalog.filter(
      (item) => item.company === company && item.model === model,
    );
    const ranked = query.trim() ? rankBySearch(pool, catalogLabel, query) : pool;
    if (carId && !ranked.some((item) => item.id === carId)) {
      const picked = catalog.find((item) => item.id === carId);
      return picked ? [picked, ...ranked] : ranked;
    }
    return ranked;
  }, [catalog, query, company, model, carId]);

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
    if (!isPlateComplete(plate)) {
      setError("پلاک را کامل وارد کنید");
      return;
    }
    setPending(true);
    try {
      const platePayload = platePartsToApi(plate);
      await createUserCar({
        car: carId,
        title: title.trim() || undefined,
        color: color.trim(),
        mileage: Number(mileage) || 0,
        model_year: Number(modelYear),
        plate_number: platePayload.plate_number,
        serial_number: platePayload.serial_number,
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
          valueLabel={
            selectedCatalogCar
              ? selectedCatalogCar.trim || "بدون تیپ"
              : undefined
          }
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
            onChange={(event) =>
              setModelYear(normalizeDigits(event.target.value, 4))
            }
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
            onChange={(event) =>
              setMileage(normalizeDigits(event.target.value, 9))
            }
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="car-color">رنگ</label>
        <input
          id="car-color"
          value={color}
          onChange={(event) => setColor(event.target.value)}
        />
      </div>
      <PlateInput value={plate} onChange={setPlate} />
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