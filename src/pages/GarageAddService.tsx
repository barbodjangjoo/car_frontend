import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { getUserCars } from "../api";
import { useAuth } from "../auth";
import { AddServiceForm } from "../components/AddServiceForm";
import { GarageShell } from "../components/GarageShell";

export function GarageAddService() {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();
  const { signedIn, ready } = useAuth();
  const [defaultMileage, setDefaultMileage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    getUserCars()
      .then((cars) => {
        const match = cars.find((item) => item.id === carId);
        if (!match) {
          setError("خودرو پیدا نشد");
          return;
        }
        setDefaultMileage(match.mileage);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, [carId, navigate, ready, signedIn]);

  if (!carId) {
    return <Navigate to="/garage" replace />;
  }

  return (
    <GarageShell>
      <main className="garage-main garage-car-detail">
        <header className="garage-car-detail__top">
          <div className="garage-car-detail__top-main">
            <Link
              to={`/garage/${carId}`}
              className="garage-car-detail__back"
              aria-label="انصراف و بازگشت"
            >
              <ChevronRight size={22} strokeWidth={2} aria-hidden />
            </Link>
            <h1 className="garage-car-detail__top-title">افزودن سرویس</h1>
          </div>
        </header>

        {loading ? <p className="hint">در حال بارگذاری</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {!loading && !error ? (
          <AddServiceForm
            carId={carId}
            defaultMileage={defaultMileage}
            onCreated={(service) =>
              navigate(`/garage/${carId}/services/${service.id}`, { replace: true })
            }
          />
        ) : null}
      </main>
    </GarageShell>
  );
}