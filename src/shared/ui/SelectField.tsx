import { useId, type SelectHTMLAttributes } from "react";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: readonly string[];
};
export function SelectField({
  label,
  id: providedId,
  name,
  options,
  value,
  defaultValue,
  ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <select
        {...props}
        id={id}
        name={name ?? id}
        value={value}
        defaultValue={value === undefined ? (defaultValue ?? "") : undefined}
      >
        <option value="" disabled>
          انتخاب کنید
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
