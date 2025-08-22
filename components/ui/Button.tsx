import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  block?: boolean;
};

export default function Button({
  variant = "primary",
  size = "md",
  block = false,
  className,
  ...props
}: Props) {
  const base = "inline-flex items-center justify-center rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants: Record<Variant, string> = {
    primary:  "bg-black text-white border-black hover:opacity-90 dark:bg-white dark:text-black dark:border-white",
    secondary:"bg-transparent text-current border-current hover:bg-black/5 dark:hover:bg-white/10",
    ghost:    "bg-transparent border-transparent hover:bg-black/5 dark:hover:bg-white/10",
  };
  const sizes: Record<Size, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-5 py-3 text-lg",
  };

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], block && "w-full", className)}
      {...props}
    />
  );
}
