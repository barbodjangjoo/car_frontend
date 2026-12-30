import { type ReactNode } from "react";

export function Pill({
  children,
  green = false,
}: {
  children: ReactNode;
  green?: boolean;
}) {
  return <span className={`pill ${green ? "green" : ""}`}>{children}</span>;
}
