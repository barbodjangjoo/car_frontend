import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import {
  formatDate,
  formatMoney,
  formatNumber,
  getCarService,
  type CarService,
} from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";
import { useHorizontalSwipe } from "../hooks/useHorizontalSwipe";

export function GarageServiceDetail() {
  const { carId, serviceId } = useParams<{ carId: string; serviceId: string }>();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);
  const { signedIn, ready } = useAuth();
  const [service, setService] = useState<CarService | null>(null);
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
    if (!serviceId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    getCarService(serviceId)
      .then(setService)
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
    enabled: mobileView && !loading && Boolean(service),
    onSwipeRight: goBack,
  });

  if (!carId || !serviceId) {
    return <Navigate to="/garage" replace />;
  }

  return (
    <GarageShell>
      <main ref={mainRef} className="garage-main garage-car-detail garage-service-detail">
        <header className="garage-car-detail__top">
          <Link
            to={`/garage/${carId}`}
            className="garage-car-detail__back"
            aria-label="بازگشت به خودرو"
          >
            <ChevronRight size={22} strokeWidth={2} aria-hidden />
          </Link>
        </header>

        {loading ? <p className="hint">در حال بارگذاری</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {!loading && service ? (
          <>
            <div className="garage-service-detail__hero">
              <p className="garage-service-detail__kicker">سرویس</p>
              <h1>{service.service_type}</h1>
              <time dateTime={service.service_date} className="garage-service-detail__date">
                {formatDate(service.service_date)}
              </time>
            </div>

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
                <p>{service.service_notes}</p>
              </section>
            ) : null}

            {mobileView ? (
              <p className="garage-car-detail__swipe-hint">برای بازگشت به خودرو، به راست بکشید</p>
            ) : null}
          </>
        ) : null}
      </main>
    </GarageShell>
  );
}