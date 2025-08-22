import { ReactNode } from "react";

type CardProps = {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export default function Card({ title, children, footer }: CardProps) {
  return (
    <div className="rounded-xl border p-4 shadow-sm hover:shadow-md transition">
      {title && <h2 className="font-medium text-lg mb-2">{title}</h2>}
      <div>{children}</div>
      {footer && <div className="mt-3 text-sm opacity-70">{footer}</div>}
    </div>
  );
}
