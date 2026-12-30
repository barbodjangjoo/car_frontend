import type { CarDraft } from "../types";
import { TextField } from "../../../shared/ui/TextField";
import { SelectField } from "../../../shared/ui/SelectField";
import { carFormOptions } from "../carFormOptions";

interface CarPersonalFieldsProps {
  draft: CarDraft;
  onChange: (field: keyof CarDraft, value: string) => void;
}
export function CarPersonalFields({ draft, onChange }: CarPersonalFieldsProps) {
  return (
    <div className="form-grid">
      <TextField
        label="نام دلخواه"
        placeholder="مثلاً گلف من"
        value={draft.title}
        onChange={(e) => onChange("title", e.target.value)}
      />
      <SelectField
        label="رنگ بدنه"
        options={carFormOptions.colors}
        value={draft.color}
        onChange={(e) => onChange("color", e.target.value)}
      />
      <TextField
        label="کارکرد (کیلومتر)"
        inputMode="numeric"
        value={draft.mileage}
        onChange={(e) => onChange("mileage", e.target.value)}
      />
      <TextField
        label="پلاک"
        placeholder="۲۱ ب ۴۵۶"
        value={draft.plate}
        onChange={(e) => onChange("plate", e.target.value)}
      />
      <TextField
        label="کد ایران"
        maxLength={2}
        value={draft.code}
        onChange={(e) => onChange("code", e.target.value)}
      />
      <SelectField
        label="گاراژ"
        options={carFormOptions.garages}
        value={draft.garage}
        onChange={(e) => onChange("garage", e.target.value)}
      />
    </div>
  );
}
