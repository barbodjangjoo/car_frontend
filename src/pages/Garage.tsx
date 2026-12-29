import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getHouseholds,
  getUserCars,
  roleLabel,
  type Household,
  type UserCar,
} from "../api";
import { useAuth } from "../auth";
import { AddCarForm } from "../components/AddCarForm";
import { GarageCarCard } from "../components/GarageCarCard";
import { GarageShell } from "../components/GarageShell";

export function Garage() {
  const navigate = useNavigate();
  const { signedIn, ready } = useAuth();
  const [cars, setCars] = useState<UserCar[]>([]);
  const [households, setHouseholds] = useState<Household[]>([]);
  const [error, setError] = useState("");
  const [addingCar, setAddingCar] = useState(false);

  const ownedHousehold = households.find((item) => item.my_role === "owner");

  useEffect(() => {
    if (!ready) {
      return;
    }
    if (!signedIn) {
      navigate("/login");
      return;
    }
    Promise.all([getUserCars(), getHouseholds()])
      .then(([nextCars, nextHouseholds]) => {
        setCars(nextCars);
        setHouseholds(nextHouseholds);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      });
  }, [navigate, ready, signedIn]);

  const empty = cars.length === 0 && !error;

  return (
    <GarageShell>
      <main className={`garage-main${empty && !addingCar ? " garage-main--empty" : ""}`}>
        {error ? <p className="error">{error}</p> : null}
        {addingCar ? (
          <AddCarForm
            adderRole={roleLabel(ownedHousehold?.my_role ?? "owner")}
            onCancel={() => setAddingCar(false)}
            onCreated={() => {
              setAddingCar(false);
              getUserCars().then(setCars).catch(() => undefined);
            }}
          />
        ) : empty ? (
          <>
            <div className="garage-empty">
              <p className="garage-empty-text">هیچ خودرویی برای نمایش وجود ندارد</p>
            </div>
            <div className="garage-empty-dock">
              <button
                className="garage-add-btn"
                type="button"
                onClick={() => setAddingCar(true)}
              >
                افزودن خودرو
              </button>
            </div>
          </>
        ) : (
          <div className="garage-list">
            {cars.map((car) => (
              <GarageCarCard
                key={car.id}
                car={car}
                onUpdated={(next) =>
                  setCars((current) =>
                    current.map((item) => (item.id === next.id ? next : item)),
                  )
                }
              />
            ))}
            <button
              className="garage-add-btn garage-add-btn--inline"
              type="button"
              onClick={() => setAddingCar(true)}
            >
              افزودن خودرو
            </button>
          </div>
        )}
      </main>
    </GarageShell>
  );
}