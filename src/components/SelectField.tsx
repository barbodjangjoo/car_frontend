import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectFieldProps = {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  valueLabel?: string;
  disabled?: boolean;
  hideLabel?: boolean;
  tone?: "default" | "soft";
  id?: string;
};

export function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder = "انتخاب کنید",
  valueLabel,
  disabled = false,
  hideLabel = false,
  tone = "default",
  id,
}: SelectFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const selected = options.find((option) => option.value === value);
  const hasValue = Boolean(value);
  const displayLabel =
    selected?.label ?? (hasValue ? (valueLabel ?? value) : placeholder);
  const isPlaceholder = !hasValue;

  useEffect(() => {
    if (!open) {
      return;
    }
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function pick(next: string) {
    onChange(next);
    setOpen(false);
  }

  return (
    <div
      ref={rootRef}
      className={`select-field select-field--${tone}${disabled ? " select-field--disabled" : ""}${open ? " select-field--open" : ""}`}
    >
      <label
        className={`select-field__label${hideLabel ? " select-field__label--sr" : ""}`}
        htmlFor={fieldId}
      >
        {label}
      </label>
      <button
        id={fieldId}
        type="button"
        className="select-field__trigger"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          if (!disabled) {
            setOpen((current) => !current);
          }
        }}
      >
        <span
          className={`select-field__value${isPlaceholder ? " select-field__value--placeholder" : ""}`}
        >
          {displayLabel}
        </span>
        <ChevronDown className="select-field__chevron" size={18} strokeWidth={2} aria-hidden />
      </button>
      {open ? (
        <ul className="select-field__menu" role="listbox" aria-label={label}>
          {options.map((option) => {
            const active = option.value === value;
            return (
              <li key={`${option.value}-${option.label}`} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`select-field__option${active ? " select-field__option--active" : ""}`}
                  disabled={option.disabled}
                  onClick={() => pick(option.value)}
                >
                  <span>{option.label}</span>
                  {active ? (
                    <Check className="select-field__check" size={16} strokeWidth={2.5} aria-hidden />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}