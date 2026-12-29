import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import {
  deleteCarService,
  formatDate,
  formatMoney,
  formatNumber,
  getCarService,
  updateCarService,
  type CarService,
} from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";
import { useHorizontalSwipe } from "../hooks/useHorizontalSwipe";
import { normalizeDigits } from "../lib/phone";

export function GarageServiceDetail() {
  const { carId, serviceId } = useParams<{ carId: string; serviceId: string }>();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);
  const { signedIn, ready } = useAuth();
  const [service, setService] = useState<CarService | null>(null);
  const [editing, setEditing] = useState(false);
  const [serviceType, setServiceType] = useState("");
  const [serviceDate, setServiceDate] = useState("");
  const [serviceMileage, setServiceMileage] = useState("");
  const [serviceCost, setServiceCost] = useState("");
  const [serviceNotes, setServiceNotes] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [mobileView, setMobileView] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 860px)").matches
      : false,
  );

  function applyServiceToForm(next: CarService) {
    setServiceType(next.service_type);
    setServiceDate(next.service_date);
    setServiceMileage(String(next.service_mileage));
    setServiceCost(String(next.service_cost));
    setServiceNotes(next.service_notes ?? "");
  }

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
    if (!serviceId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    getCarService(serviceId)
      .then((next) => {
        setService(next);
        applyServiceToForm(next);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
        setService(null);
      })
      .finally(() => setLoading(false));
  }, [navigate, ready, serviceId, signedIn]);

  const goBack = useCallback(() => {
    if (carId) {
      navigate(`/garage/${carId}`);
      return;
    }
    navigate("/garage");
  }, [carId, navigate]);

  useHorizontalSwipe(mainRef, {
    enabled: mobileView && !loading && Boolean(service) && !editing,
    onSwipeRight: goBack,
  });

  function cancelEdit() {
    if (service) {
      applyServiceToForm(service);
    }
    setEditing(false);
    setError("");
  }

  async function onSave(event: FormEvent) {
    event.preventDefault();
    if (!serviceId || !service) {
      return;
    }
    setError("");
    setMessage("");
    setPending(true);
    try {
      const next = await updateCarService(serviceId, {
        service_type: serviceType.trim(),
        service_date: serviceDate,
        service_mileage: Number(serviceMileage) || 0,
        service_cost: serviceCost.trim() || "0",
        service_notes: serviceNotes.trim() || null,
      });
      setService(next);
      applyServiceToForm(next);
      setEditing(false);
      setMessage("ذخیره شد");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره انجام نشد");
    } finally {
      setPending(false);
    }
  }

  async function onDelete() {
    if (!serviceId || !carId) {
      return;
    }
    if (!window.confirm("این سرویس حذف شود؟")) {
      return;
    }
    setError("");
    setPending(true);
    try {
      await deleteCarService(serviceId);
      navigate(`/garage/${carId}`, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف انجام نشد");
      setPending(false);
    }
  }

  if (!carId || !serviceId) {
    return <Navigate to="/garage" replace />;
  }

  return (
    <GarageShell>
      <main ref={mainRef} className="garage-main garage-car-detail garage-service-detail">
        <header className="garage-car-detail__top">
          <div className="garage-car-detail__top-main">
            <Link
              to={`/garage/${carId}`}
              className="garage-car-detail__back"
              aria-label="بازگشت به خودرو"
            >
              <ChevronRight size={22} strokeWidth={2} aria-hidden />
            </Link>
            <h1 className="garage-car-detail__top-title">
              {loading ? "…" : service?.service_type ?? "سرویس"}
            </h1>
          </div>
        </header>

        {loading ? <p className="hint">در حال بارگذاری</p> : null}
        {error ? <p className="error">{error}</p> : null}
        {message ? <p className="hint">{message}</p> : null}

        {!loading && service ? (
          <>
            {!editing ? (
              <>
                <time
                  dateTime={service.service_date}
                  className="garage-service-detail__date garage-service-detail__date--block"
                >
                  {formatDate(service.service_date)}
                </time>

                <dl className="garage-car-detail__specs garage-service-detail__specs">
                  <div>
                    <dt>نوع سرویس</dt>
                    <dd>{service.service_type}</dd>
                  </div>
                  <div>
                    <dt>تاریخ</dt>
                    <dd>{formatDate(service.service_date)}</dd>
                  </div>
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
                  <section className="garage-service-detail__notes" aria-labelledby="service-notes">
                    <h2 id="service-notes">توضیحات</h2>
                    <p className="service-notes-clamp">{service.service_notes}</p>
                  </section>
                ) : null}

                <footer className="garage-service-detail__dock">
                  <button
                    className="garage-add-btn"
                    type="button"
                    disabled={pending}
                    onClick={() => setEditing(true)}
                  >
                    ویرایش
                  </button>
                  <button
                    className="garage-btn-danger"
                    type="button"
                    disabled={pending}
                    onClick={onDelete}
                  >
                    {pending ? "در حال حذف" : "حذف سرویس"}
                  </button>
                </footer>
              </>
            ) : (
              <form className="add-service-form" onSubmit={onSave}>
                <div className="field">
                  <label htmlFor="edit-service-type">نوع سرویس</label>
                  <input
                    id="edit-service-type"
                    value={serviceType}
                    onChange={(event) => setServiceType(event.target.value)}
                    required
                  />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="edit-service-date">تاریخ</label>
                    <input
                      id="edit-service-date"
                      type="date"
                      dir="ltr"
                      value={serviceDate}
                      onChange={(event) => setServiceDate(event.target.value)}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="edit-service-mileage">کارکرد</label>
                    <input
                      id="edit-service-mileage"
                      dir="ltr"
                      inputMode="numeric"
                      value={serviceMileage}
                      onChange={(event) =>
                        setServiceMileage(normalizeDigits(event.target.value, 9))
                      }
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="edit-service-cost">هزینه (تومان)</label>
                  <input
                    id="edit-service-cost"
                    dir="ltr"
                    inputMode="decimal"
                    value={serviceCost}
                    onChange={(event) => setServiceCost(event.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="edit-service-notes">توضیحات</label>
                  <textarea
                    id="edit-service-notes"
                    rows={4}
                    value={serviceNotes}
                    onChange={(event) => setServiceNotes(event.target.value)}
                  />
                </div>
                <div className="garage-service-detail__dock">
                  <button className="garage-add-btn" type="submit" disabled={pending}>
                    {pending ? "در حال ذخیره" : "ذخیره تغییرات"}
                  </button>
                  <button
                    className="btn btn-secondary garage-service-detail__cancel"
                    type="button"
                    disabled={pending}
                    onClick={cancelEdit}
                  >
                    انصراف
                  </button>
                </div>
              </form>
            )}

            {mobileView && !editing ? (
              <p className="garage-car-detail__swipe-hint">برای بازگشت به خودرو، به راست بکشید</p>
            ) : null}
          </>
        ) : null}
      </main>
    </GarageShell>
  );
}