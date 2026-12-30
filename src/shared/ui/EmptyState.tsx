import { Search } from "lucide-react";

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty">
      <Search size={32} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
