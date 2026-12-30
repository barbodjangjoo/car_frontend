import { useId, type TextareaHTMLAttributes } from "react";
type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string };
export function TextAreaField({ label, id: providedId, name, ...props }: Props) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <textarea {...props} id={id} name={name ?? id} />
    </label>
  );
}
