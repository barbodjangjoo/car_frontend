import { type ReactNode, type ButtonHTMLAttributes, type ComponentProps } from "react";
import { Link } from "react-router-dom";

type Appearance = {
  secondary?: boolean;
  children: ReactNode;
  className?: string;
};
type ButtonProps = Appearance &
  (
    | (ButtonHTMLAttributes<HTMLButtonElement> & { to?: never })
    | (ComponentProps<typeof Link> & { to: string })
  );
export function Button(props: ButtonProps) {
  const { secondary = false, className = "", ...rest } = props;
  const classes = ["btn", secondary && "secondary", className].filter(Boolean).join(" ");
  if ("to" in rest && rest.to !== undefined)
    return <Link {...(rest as ComponentProps<typeof Link>)} className={classes} />;
  return (
    <button
      type="button"
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      className={classes}
    />
  );
}
