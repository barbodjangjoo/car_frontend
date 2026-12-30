import type { CarDraft } from "../types";
import { SelectField } from "../../../shared/ui/SelectField";
import { carFormOptions } from "../carFormOptions";
import { TextField } from "../../../shared/ui/TextField";

interface CarIdentityFieldsProps {
  draft: CarDraft;
  onChange: (field: keyof CarDraft, value: string) => void;
}
export function CarIdentityFields({ draft, onChange }: CarIdentityFieldsProps) {
  return (
    <div className="form-grid">
      <SelectField
        label="سازنده"
        options={carFormOptions.manufacturers}
        value={draft.manufacturer}
        onChange={(e) => onChange("manufacturer", e.target.value)}
      />
      <SelectField
        label="مدل خودرو"
        options={carFormOptions.models}
        value={draft.model}
        onChange={(e) => onChange("model", e.target.value)}
      />
      <TextField
        label="سال ساخت"
        inputMode="numeric"
        placeholder="مثلاً ۲۰۱۹"
        value={draft.year}
        onChange={(e) => onChange("year", e.target.value)}
      />
      <SelectField
        label="نوع گیربکس"
        options={carFormOptions.gearboxes}
        value={draft.gearbox}
        onChange={(e) => onChange("gearbox", e.target.value)}
      />
    </div>
  );
}
