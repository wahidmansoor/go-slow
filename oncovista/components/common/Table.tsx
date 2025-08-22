import * as React from "react";
import clsx from "clsx";

export function Table({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table
        className={clsx(
          "w-full text-left text-sm border-collapse",
          className
        )}
        {...props}
      />
    </div>
  );
}

export function THead(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props} />;
}
export function TBody(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}
export function TR(props: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr className="border-b border-zinc-200/60 dark:border-zinc-800/60" {...props} />;
}
export function TH({
  className,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={clsx(
        "px-3 py-2 font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900",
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
