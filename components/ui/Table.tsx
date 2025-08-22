import { ReactNode } from "react";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[600px] w-full border rounded-xl">{children}</table>
    </div>
  );
}

export function THead({ children }: { children: ReactNode }) {
  return <thead className="bg-gray-50 dark:bg-gray-900/30">{children}</thead>;
}

export function TBody({ children }: { children: ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TR({ children }: { children: ReactNode }) {
  return <tr className="odd:bg-black/0 even:bg-black/5 dark:even:bg-white/5">{children}</tr>;
}

export function TH({ children }: { children: ReactNode }) {
  return <th className="text-left p-3 border-b">{children}</th>;
}

export function TD({ children }: { children: ReactNode }) {
  return <td className="p-3 border-b">{children}</td>;
}
