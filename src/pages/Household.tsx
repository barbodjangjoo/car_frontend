import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createHousehold, getHouseholds, type Household as HouseholdType } from "../api";
import { useAuth } from "../auth";
import { HouseholdCard } from "../components/HouseholdCard";
import { GarageShell } from "../components/GarageShell";

export function Household() {
  const navigate = useNavigate();
  const { signedIn, ready } = useAuth();
  const [households, setHouseholds] = useState<HouseholdType[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ready) {
      return;
    }
    if (!signedIn) {
      navigate("/login");
      return;
    }
    setLoading(true);
    getHouseholds()
      .then(setHouseholds)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, [navigate, ready, signedIn]);

  async function onCreateHousehold() {
    setPending(true);
    setError("");
    try {
      const created = await createHousehold("");
      const list = await getHouseholds();
      setHouseholds(list);
      navigate(`/household/${created.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ایجاد خانه انجام نشد");
    } finally {
      setPending(false);
    }
  }

  const empty = !loading && !error && households.length === 0;

  return (
    <GarageShell>
      <main
        className={`garage-main household-main${empty ? " garage-main--empty" : ""}`}
      >
        {loading ? <p className="hint">در حال بارگذاری خانوار</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {empty ? (
          <>
            <div className="garage-empty">
              <p className="garage-empty-text">هیچ خانه‌ای برای نمایش وجود ندارد</p>
            </div>
            <div className="garage-empty-dock">
              <button
                className="garage-add-btn"
                type="button"
                disabled={pending}
                onClick={onCreateHousehold}
              >
                {pending ? "در حال ایجاد" : "ایجاد خانه"}
              </button>
            </div>
          </>
        ) : (
          <div className="garage-list household-list">
            {households.map((household) => (
              <HouseholdCard key={household.id} household={household} />
            ))}
            <button
              className="garage-add-btn garage-add-btn--inline"
              type="button"
              disabled={pending}
              onClick={onCreateHousehold}
            >
              {pending ? "در حال ایجاد" : "ایجاد خانه"}
            </button>
          </div>
        )}
      </main>
    </GarageShell>
  );
}