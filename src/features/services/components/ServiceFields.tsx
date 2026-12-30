import type { Car } from "../../../entities/car/types";
import { TextField } from "../../../shared/ui/TextField";
import { SelectField } from "../../../shared/ui/SelectField";
import { TextAreaField } from "../../../shared/ui/TextAreaField";

export function ServiceFields({ car }: { car: Car }) {
  return (
    <div className="form-grid">
      <TextField label="خودرو" value={car.name} readOnly />
      <SelectField
        label="نوع سرویس"
        options={[
          "تعویض روغن و فیلتر",
          "سرویس دوره‌ای",
          "تعویض لنت ترمز",
          "تعویض لاستیک",
          "سایر",
        ]}
      />
      <TextField label="تاریخ سرویس" type="date" />
      <TextField label="کارکرد هنگام سرویس (کیلومتر)" type="number" min="0" />
      <TextField label="هزینه (تومان)" type="number" min="0" />
      <TextAreaField label="یادداشت سرویس" placeholder="برند قطعات و جزئیات سرویس..." />
    </div>
  );
}
