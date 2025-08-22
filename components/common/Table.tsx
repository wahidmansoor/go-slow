import * as React from "react";
import clsx from "clsx";

export function Table({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <table
      className={clsx(
        "w-full text-left text-sm border-collapse",
        "text-zinc-800 dark:text-zinc-200",
        className
      )}
      {...props}
    />
  );
}

export function THead(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props} />;
}
export function TBody(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}
export function TR(props: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className="border-b border-zinc-200 dark:border-zinc-800"
      {...props}
    />
  );
}
export function TH({
  className,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={clsx(
        "px-3 py-2 font-semibold",
        "bg-zinc-50 text-zinc-700",
        "dark:bg-zinc-900 dark:text-zinc-200",
        className
      )}
      {...props}
    />
  );
}
export function TD({
  className,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={clsx("px-3 py-2 align-top", className)} {...props} />;
}
