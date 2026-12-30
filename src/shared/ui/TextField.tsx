import { useId, type InputHTMLAttributes } from "react";
type Props = InputHTMLAttributes<HTMLInputElement> & { label: string };
export function TextField({ label, id: providedId, name, ...props }: Props) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input {...props} id={id} name={name ?? id} />
    </label>
  );
}
