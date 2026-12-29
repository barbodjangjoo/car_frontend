import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Pencil, X } from "lucide-react";
import { formatNumber, updateUserCar, type UserCar } from "../api";
import { normalizeDigits } from "../lib/phone";

type GarageCarCardProps = {
  car: UserCar;
  onUpdated: (car: UserCar) => void;
};

export function GarageCarCard({ car, onUpdated }: GarageCarCardProps) {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState(car.title ?? "");
  const [color, setColor] = useState(car.color ?? "");
  const [modelYear, setModelYear] = useState(String(car.model_year));
  const [mileage, setMileage] = useState(String(car.mileage));

  function resetDraft() {
    setTitle(car.title ?? "");
    setColor(car.color ?? "");
    setModelYear(String(car.model_year));
    setMileage(String(car.mileage));
    setError("");
  }

  function closeEdit() {
    resetDraft();
    setEditing(false);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const next = await updateUserCar(car.id, {
        title: title.trim(),
        color: color.trim(),
        model_year: Number(modelYear),
        mileage: Number(mileage) || 0,
      });
      onUpdated(next);
      setEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره انجام نشد");
    } finally {
      setPending(false);
    }
  }

  function openDetail() {
    if (!editing) {
      navigate(`/garage/${car.id}`);
    }
  }

  return (
    <article
      className={`garage-car-card${editing ? "" : " garage-car-card--clickable"}`}
      onClick={openDetail}
      onKeyDown={(event) => {
        if (editing) {
          return;
        }
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openDetail();
        }
      }}
      role={editing ? undefined : "button"}
      tabIndex={editing ? undefined : 0}
    >
      <div className="garage-car-card__head">
        {!editing ? (
          <button
            className="garage-car-card__edit"
            type="button"
            aria-label="بروزرسانی خودرو"
            onClick={(event) => {
              event.stopPropagation();
              setEditing(true);
            }}
          >
            <Pencil size={16} strokeWidth={2} />
          </button>
        ) : (
          <div
            className="garage-car-card__edit-actions"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="garage-car-card__edit garage-car-card__edit--save"
              type="submit"
              form={`garage-car-form-${car.id}`}
              disabled={pending}
              aria-label="ذخیره"
            >
              <Check size={16} strokeWidth={2.5} />
            </button>
            <button
              className="garage-car-card__edit"
              type="button"
              disabled={pending}
              aria-label="انصراف"
              onClick={(event) => {
                event.stopPropagation();
                closeEdit();
              }}
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <form
          id={`garage-car-form-${car.id}`}
          className="garage-car-card__form"
          onSubmit={onSubmit}
          onClick={(event) => event.stopPropagation()}
        >
          <label className="garage-car-card__field">
            <span>نام</span>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className="garage-car-card__field">
            <span>رنگ</span>
            <input value={color} onChange={(e) => setColor(e.target.value)} />
          </label>
          <label className="garage-car-card__field">
            <span>سال تولید</span>
            <input
              dir="ltr"
              inputMode="numeric"
              value={modelYear}
              onChange={(e) =>
                setModelYear(normalizeDigits(e.target.value, 4))
              }
            />
          </label>
          <label className="garage-car-card__field">
            <span>کارکرد</span>
            <input
              dir="ltr"
              inputMode="numeric"
              value={mileage}
              onChange={(e) =>
                setMileage(normalizeDigits(e.target.value, 9))
              }
            />
          </label>
          {error ? <p className="error">{error}</p> : null}
        </form>
      ) : (
        <dl className="garage-car-card__meta">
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
        </dl>
      )}
    </article>
  );
}