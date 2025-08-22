import * as React from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";

const base = "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";
const variants: Record<Variant,string> = {
  primary: "bg-zinc-900 text-white hover:bg-zinc-800 focus:ring-zinc-400 dark:bg-zinc-100 dark:text-zinc-900",
  secondary: "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 focus:ring-zinc-300 dark:bg-zinc-800 dark:text-zinc-100",
  ghost: "bg-transparent hover:bg-zinc-100 text-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-100"
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant="primary", ...props }, ref) => (
    <button ref={ref} className={clsx(base, variants[variant], className)} {...props} />
  )
);
Button.displayName = "Button";
