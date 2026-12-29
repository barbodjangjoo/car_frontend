import { type FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  carAdder,
  deleteUserCar,
  formatNumber,
  getCatalogCars,
  getHouseholds,
  getUserCars,
  householdForCar,
  updateUserCar,
  type CatalogCar,
  type Household,
  type UserCar,
} from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";
import { Plate } from "../components/Plate";

export function Garage() {
  const navigate = useNavigate();
  const { user, signedIn, ready } = useAuth();
  const [cars, setCars] = useState<UserCar[]>([]);
  const [catalog, setCatalog] = useState<CatalogCar[]>([]);
  const [households, setHouseholds] = useState<Household[]>([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [mileage, setMileage] = useState("");
  const [title, setTitle] = useState("");
  const [pending, setPending] = useState(false);

  const catalogById = useMemo(
    () => new Map(catalog.map((item) => [item.id, item])),
    [catalog],
  );

  useEffect(() => {
    if (!ready) {
      return;
    }
    if (!signedIn) {
      navigate("/login");
      return;
    }
    Promise.all([getUserCars(), getCatalogCars(), getHouseholds()])
      .then(([nextCars, nextCatalog, nextHouseholds]) => {
        setCars(nextCars);
        setCatalog(nextCatalog);
        setHouseholds(nextHouseholds);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      });
  }, [navigate, ready, signedIn]);

  function startEdit(car: UserCar) {
    setEditing(car.id);
    setMileage(String(car.mileage));
    setTitle(car.title ?? "");
    setError("");
  }

  async function onSave(event: FormEvent, car: UserCar) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const next = await updateUserCar(car.id, {
        title: title.trim(),
        mileage: Number(mileage) || 0,
      });
      setCars((current) => current.map((item) => (item.id === car.id ? next : item)));
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره انجام نشد");
    } finally {
      setPending(false);
    }
  }

  async function onDelete(car: UserCar) {
    setPending(true);
    setError("");
    try {
      await deleteUserCar(car.id);
      setCars((current) => current.filter((item) => item.id !== car.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف انجام نشد");
    } finally {
      setPending(false);
    }
  }

  return (
    <GarageShell>
      <main className="garage-main">
        <h1>خودروها</h1>
        <p className="lead">
          {user ? <bdi>{user.phone_number}</bdi> : "گاراژ خانه"}
        </p>
        {error ? <p className="error">{error}</p> : null}
        {cars.length === 0 && !error ? (
          <div className="empty">
            <p>هنوز خودرویی ثبت نشده است</p>
          </div>
        ) : (
          <div className="car-list">
            {cars.map((car) => {
              const spec = catalogById.get(car.car);
              const adder = carAdder(car, households);
              const household = householdForCar(car, households);
              const canDelete = household?.my_role === "owner";
              return (
                <article className="car-card" key={car.id}>
                  <div className="car-card-top">
                    <div>
                      <p className="car-kicker">
                        {spec
                          ? `${spec.company} ${spec.model}${spec.trim ? ` ${spec.trim}` : ""}`
                          : formatNumber(car.model_year)}
                      </p>
                      <h2>{car.title || "خودرو بدون نام"}</h2>
                    </div>
                    <Plate value={car.plate_number} />
                  </div>
                  <dl className="car-meta">
                    <div>
                      <dt>سال</dt>
                      <dd>{formatNumber(car.model_year)}</dd>
                    </div>
                    <div>
                      <dt>کارکرد</dt>
                      <dd>{formatNumber(car.mileage)}</dd>
                    </div>
                    <div>
                      <dt>رنگ</dt>
                      <dd>{car.color || "—"}</dd>
                    </div>
                    <div>
                      <dt>ثبت‌کننده</dt>
                      <dd>
                        {adder
                          ? `${adder.name} · ${adder.role}`
                          : "نامشخص"}
                      </dd>
                    </div>
                  </dl>
                  {editing === car.id ? (
                    <form
                      className="garage-edit"
                      onSubmit={(event) => onSave(event, car)}
                    >
                      <label className="field">
                        <span>نام خودرو</span>
                        <input
                          value={title}
                          onChange={(event) => setTitle(event.target.value)}
                        />
                      </label>
                      <label className="field">
                        <span>کارکرد</span>
                        <input
                          dir="ltr"
                          inputMode="numeric"
                          value={mileage}
                          onChange={(event) => setMileage(event.target.value)}
                        />
                      </label>
                      <div className="form-actions">
                        <button
                          className="btn btn-primary"
                          type="submit"
                          disabled={pending}
                        >
                          ذخیره
                        </button>
                        <button
                          className="btn btn-secondary"
                          type="button"
                          onClick={() => setEditing(null)}
                        >
                          انصراف
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="form-actions garage-actions">
                      <button
                        className="btn btn-secondary"
                        type="button"
                        onClick={() => startEdit(car)}
                      >
                        ویرایش
                      </button>
                      {canDelete ? (
                        <button
                          className="btn btn-secondary"
                          type="button"
                          disabled={pending}
                          onClick={() => onDelete(car)}
                        >
                          حذف
                        </button>
                      ) : null}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>
    </GarageShell>
  );
}
