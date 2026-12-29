import { type FormEvent, useEffect, useMemo, useState } from "react";
import { createUserCar, getCatalogCars, type CatalogCar } from "../api";

type AddCarFormProps = {
  adderRole?: string;
  onCancel: () => void;
  onCreated: () => void;
};

function unique(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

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

  const filtered = useMemo(() => {
    const needle = query.trim();
    if (!needle) {
      return catalog;
    }
    return catalog.filter((item) =>
      `${item.company} ${item.model} ${item.trim ?? ""}`.includes(needle),
    );
  }, [catalog, query]);

  const companies = unique(filtered.map((item) => item.company));
  const models = unique(
    filtered.filter((item) => item.company === company).map((item) => item.model),
  );
  const trims = filtered.filter(
    (item) => item.company === company && item.model === model,
  );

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
        <label htmlFor="car-search">جستجو در فهرست</label>
        <input
          id="car-search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setCompany("");
            setModel("");
            setCarId("");
          }}
          placeholder="شرکت یا مدل"
        />
      </div>
      <div className="field">
        <label htmlFor="car-company">شرکت</label>
        <select
          id="car-company"
          value={company}
          onChange={(event) => {
            setCompany(event.target.value);
            setModel("");
            setCarId("");
          }}
          required
        >
          <option value="">انتخاب شرکت</option>
          {companies.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="car-model">مدل</label>
          <select
            id="car-model"
            value={model}
            onChange={(event) => {
              setModel(event.target.value);
              setCarId("");
            }}
            required
            disabled={!company}
          >
            <option value="">انتخاب مدل</option>
            {models.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="car-trim">تیپ</label>
          <select
            id="car-trim"
            value={carId}
            onChange={(event) => setCarId(event.target.value)}
            required
            disabled={!model}
          >
            <option value="">انتخاب تیپ</option>
            {trims.map((item) => (
              <option key={item.id} value={item.id}>
                {item.trim || "بدون تیپ"}
              </option>
            ))}
          </select>
        </div>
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
