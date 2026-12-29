import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import {
  formatDate,
  formatMoney,
  formatNumber,
  getCatalogCars,
  getCarServices,
  getUserCars,
  type CarService,
  type CatalogCar,
  type UserCar,
} from "../api";
import { useAuth } from "../auth";
import { Plate } from "../components/Plate";
import { GarageShell } from "../components/GarageShell";
import { catalogLabel } from "../lib/catalog";

export function GarageCarDetail() {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();
  const { signedIn, ready } = useAuth();
  const [car, setCar] = useState<UserCar | null>(null);
  const [catalog, setCatalog] = useState<CatalogCar | null>(null);
  const [services, setServices] = useState<CarService[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ready) {
      return;
    }
    if (!signedIn) {
      navigate("/login");
      return;
    }
    if (!carId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    Promise.all([getUserCars(), getCatalogCars(), getCarServices(carId)])
      .then(([cars, catalogCars, nextServices]) => {
        const match = cars.find((item) => item.id === carId) ?? null;
        if (!match) {
          setError("خودرو پیدا نشد");
          setCar(null);
          return;
        }
        setCar(match);
        setCatalog(catalogCars.find((item) => item.id === match.car) ?? null);
        const fromList = match.services?.length ? match.services : nextServices;
        setServices(
          [...fromList].sort((a, b) => b.service_date.localeCompare(a.service_date)),
        );
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, [carId, navigate, ready, signedIn]);

  const heading = useMemo(() => {
    if (!car) {
      return "";
    }
    const custom = car.title?.trim();
    if (custom) {
      return custom;
    }
    if (catalog) {
      return catalogLabel(catalog);
    }
    return "خودرو";
  }, [car, catalog]);

  if (!carId) {
    return <Navigate to="/garage" replace />;
  }

  return (
    <GarageShell>
      <main className="garage-main garage-car-detail">
        <header className="garage-car-detail__top">
          <Link to="/garage" className="garage-car-detail__back" aria-label="بازگشت به گاراژ">
            <ChevronRight size={22} strokeWidth={2} aria-hidden />
          </Link>
        </header>

        {loading ? <p className="hint">در حال بارگذاری</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {!loading && car ? (
          <>
            <div className="garage-car-detail__hero">
              <h1>{heading}</h1>
              {catalog ? (
                <p className="garage-car-detail__model">{catalogLabel(catalog)}</p>
              ) : null}
              <Plate value={car.plate_number} />
            </div>

            <section className="garage-car-detail__section" aria-labelledby="car-specs-heading">
              <h2 id="car-specs-heading">مشخصات</h2>
              <dl className="garage-car-detail__specs">
                <div>
                  <dt>نام</dt>
                  <dd>{car.title?.trim() || "—"}</dd>
                </div>
                <div>
                  <dt>رنگ</dt>
                  <dd>{car.color?.trim() || "—"}</dd>
                </div>
                <div>
                  <dt>سال تولید</dt>
                  <dd>
                    <bdi>{car.model_year}</bdi>
                  </dd>
                </div>
                <div>
                  <dt>کارکرد</dt>
                  <dd>{formatNumber(car.mileage)}</dd>
                </div>
                {catalog ? (
                  <>
                    <div>
                      <dt>شرکت</dt>
                      <dd>{catalog.company}</dd>
                    </div>
                    <div>
                      <dt>مدل</dt>
                      <dd>{catalog.model}</dd>
                    </div>
                    {catalog.trim ? (
                      <div>
                        <dt>تریم</dt>
                        <dd>{catalog.trim}</dd>
                      </div>
                    ) : null}
                  </>
                ) : null}
              </dl>
            </section>

            <section className="garage-car-detail__section" aria-labelledby="car-services-heading">
              <h2 id="car-services-heading">سرویس‌ها</h2>
              {services.length === 0 ? (
                <p className="garage-car-detail__empty">هنوز سرویسی ثبت نشده است</p>
              ) : (
                <ul className="garage-service-list">
                  {services.map((service) => (
                    <li key={service.id} className="garage-service-card">
                      <div className="garage-service-card__head">
                        <strong>{service.service_type}</strong>
                        <time dateTime={service.service_date}>
                          {formatDate(service.service_date)}
                        </time>
                      </div>
                      <dl className="garage-service-card__meta">
                        <div>
                          <dt>کارکرد</dt>
                          <dd>{formatNumber(service.service_mileage)}</dd>
                        </div>
                        <div>
                          <dt>هزینه</dt>
                          <dd>{formatMoney(service.service_cost)}</dd>
                        </div>
                      </dl>
                      {service.service_notes?.trim() ? (
                        <p className="garage-service-card__notes">{service.service_notes}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        ) : null}
      </main>
    </GarageShell>
  );
}