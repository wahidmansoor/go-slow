import * as React from "react";
import clsx from "clsx";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        // balanced light/dark defaults + gentle shadow
        "rounded-2xl border bg-white text-zinc-800 shadow-sm",
        "border-zinc-200",
        "dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800",
        "p-4 md:p-6",
        className
      )}
      {...props}
    />
  );
}
