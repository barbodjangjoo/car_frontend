import { Search } from "lucide-react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}
export function SearchField({
  value,
  onChange,
  placeholder = "جست‌وجو...",
  label = "جست‌وجو",
}: SearchFieldProps) {
  return (
    <label className="search">
      <Search size={18} />
      <input
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
