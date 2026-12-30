interface FilterTabsProps {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
}
export function FilterTabs({
  options,
  value,
  onChange,
  label = "فیلتر نمایش",
}: FilterTabsProps) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          type="button"
          aria-pressed={option === value}
          className={option === value ? "active" : ""}
          key={option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
