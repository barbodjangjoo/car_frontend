import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight, Plus } from "lucide-react";
import {
  formatDate,
  formatMoney,
  formatNumber,
  getCatalogCars,
  getUserCars,
  type CarService,
  type CatalogCar,
  type UserCar,
} from "../api";
import { useAuth } from "../auth";
import { Plate } from "../components/Plate";
import { GarageShell } from "../components/GarageShell";
import { useHorizontalSwipe } from "../hooks/useHorizontalSwipe";
import { catalogLabel } from "../lib/catalog";

function sortServices(list: CarService[]) {
  return [...list].sort((a, b) => b.service_date.localeCompare(a.service_date));
}

export function GarageCarDetail() {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);
  const { signedIn, ready } = useAuth();
  const [car, setCar] = useState<UserCar | null>(null);
  const [carIds, setCarIds] = useState<string[]>([]);
  const [catalog, setCatalog] = useState<CatalogCar | null>(null);
  const [services, setServices] = useState<CarService[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [mobileView, setMobileView] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 860px)").matches
      : false,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const onChange = () => setMobileView(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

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
    setCar(null);
    setCatalog(null);
    setServices([]);

    getUserCars()
      .then((cars) => {
        setCarIds(cars.map((item) => item.id));
        const match = cars.find((item) => item.id === carId) ?? null;
        if (!match) {
          setError("خودرو پیدا نشد");
          return;
        }
        setCar(match);
        setServices(sortServices(match.services ?? []));
        return getCatalogCars()
          .then((catalogCars) => {
            setCatalog(catalogCars.find((item) => item.id === match.car) ?? null);
          })
          .catch(() => undefined);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, [carId, navigate, ready, signedIn]);

  const carIndex = carId ? carIds.indexOf(carId) : -1;

  const goBack = useCallback(() => {
    navigate("/garage");
  }, [navigate]);

  const goNextCar = useCallback(() => {
    if (carIndex >= 0 && carIndex < carIds.length - 1) {
      navigate(`/garage/${carIds[carIndex + 1]}`);
    }
  }, [carIds, carIndex, navigate]);

  const goPrevCar = useCallback(() => {
    if (carIndex > 0) {
      navigate(`/garage/${carIds[carIndex - 1]}`);
    } else {
      goBack();
    }
  }, [carIds, carIndex, goBack, navigate]);

  useHorizontalSwipe(mainRef, {
    enabled: mobileView && !loading && Boolean(car),
    onSwipeLeft: goNextCar,
    onSwipeRight: goPrevCar,
  });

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
      <main ref={mainRef} className="garage-main garage-car-detail">
        <header className="garage-car-detail__top">
          <div className="garage-car-detail__top-main">
            <Link to="/garage" className="garage-car-detail__back" aria-label="بازگشت به گاراژ">
              <ChevronRight size={22} strokeWidth={2} aria-hidden />
            </Link>
            <h1 className="garage-car-detail__top-title">
              {loading ? "…" : heading || "خودرو"}
            </h1>
          </div>
          {mobileView && carIds.length > 1 && carIndex >= 0 ? (
            <p className="garage-car-detail__pager" aria-label="شماره خودرو در لیست">
              <bdi>
                {carIndex + 1} / {carIds.length}
              </bdi>
            </p>
          ) : null}
        </header>

        {loading ? <p className="hint">در حال بارگذاری</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {!loading && car ? (
          <>
            <div className="garage-car-detail__hero">
              {catalog ? (
                <p className="garage-car-detail__model">{catalogLabel(catalog)}</p>
              ) : null}
              <Plate value={car.plate_number} serialNumber={car.serial_number} />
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
              <div className="garage-car-detail__section-head">
                <h2 id="car-services-heading">سرویس‌ها</h2>
                <button
                  className="garage-car-detail__add-service"
                  type="button"
                  onClick={() => navigate(`/garage/${car.id}/services/new`)}
                >
                  <Plus size={16} strokeWidth={2} aria-hidden />
                  افزودن
                </button>
              </div>

              {services.length === 0 ? (
                <p className="garage-car-detail__empty">هنوز سرویسی ثبت نشده است</p>
              ) : (
                <ul className="garage-service-list">
                  {services.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        className="garage-service-card garage-service-card--clickable"
                        onClick={() =>
                          navigate(`/garage/${car.id}/services/${service.id}`)
                        }
                      >
                        <div className="garage-service-card__head">
                          <p className="garage-service-card__preview">
                            <span className="garage-service-card__preview-type">
                              {service.service_type}
                            </span>
                            {service.service_notes?.trim() ? (
                              <span className="garage-service-card__preview-notes">
                                {" — "}
                                {service.service_notes}
                              </span>
                            ) : null}
                          </p>
                          <strong className="garage-service-card__title">
                            {service.service_type}
                          </strong>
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
                          <p className="garage-service-card__notes">
                            {service.service_notes}
                          </p>
                        ) : null}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {mobileView && carIds.length > 1 ? (
              <p className="garage-car-detail__swipe-hint">برای خودروی بعدی یا قبلی، افقی بکشید</p>
            ) : null}
          </>
        ) : null}
      </main>
    </GarageShell>
  );
}