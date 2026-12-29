import { type FormEvent, useState } from "react";
import { X } from "lucide-react";
import { createCarService, type CarService } from "../api";
import { normalizeDigits } from "../lib/phone";

type AddServiceFormProps = {
  carId: string;
  defaultMileage: number;
  onCancel: () => void;
  onCreated: (service: CarService) => void;
};

export function AddServiceForm({
  carId,
  defaultMileage,
  onCancel,
  onCreated,
}: AddServiceFormProps) {
  const [serviceType, setServiceType] = useState("");
  const [serviceDate, setServiceDate] = useState(() =>
    new Date().toISOString().slice(0, 10),
  );
  const [serviceMileage, setServiceMileage] = useState(String(defaultMileage || 0));
  const [serviceCost, setServiceCost] = useState("");
  const [serviceNotes, setServiceNotes] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!serviceType.trim()) {
      setError("نوع سرویس را وارد کنید");
      return;
    }
    if (!serviceDate) {
      setError("تاریخ سرویس را وارد کنید");
      return;
    }
    setPending(true);
    try {
      const created = await createCarService(carId, {
        service_type: serviceType.trim(),
        service_date: serviceDate,
        service_mileage: Number(serviceMileage) || 0,
        service_cost: serviceCost.trim() || "0",
        service_notes: serviceNotes.trim() || null,
      });
      onCreated(created);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ثبت سرویس انجام نشد");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="add-service-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="service-type">نوع سرویس</label>
        <input
          id="service-type"
          value={serviceType}
          onChange={(event) => setServiceType(event.target.value)}
          placeholder="مثلاً تعویض روغن"
          required
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="service-date">تاریخ</label>
          <input
            id="service-date"
            type="date"
            dir="ltr"
            value={serviceDate}
            onChange={(event) => setServiceDate(event.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="service-mileage">کارکرد</label>
          <input
            id="service-mileage"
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
        <label htmlFor="service-cost">هزینه (تومان)</label>
        <input
          id="service-cost"
          dir="ltr"
          inputMode="decimal"
          value={serviceCost}
          onChange={(event) => setServiceCost(event.target.value)}
          placeholder="0"
        />
      </div>
      <div className="field">
        <label htmlFor="service-notes">توضیحات</label>
        <textarea
          id="service-notes"
          rows={3}
          value={serviceNotes}
          onChange={(event) => setServiceNotes(event.target.value)}
        />
      </div>
      {error ? <p className="error">{error}</p> : null}
      <div className="add-service-form__actions">
        <button className="garage-add-btn" type="submit" disabled={pending}>
          {pending ? "در حال ثبت" : "ثبت سرویس"}
        </button>
        <button
          className="add-service-form__cancel"
          type="button"
          disabled={pending}
          aria-label="بستن فرم"
          onClick={onCancel}
        >
          <X size={18} strokeWidth={2} />
        </button>
      </div>
    </form>
  );
}