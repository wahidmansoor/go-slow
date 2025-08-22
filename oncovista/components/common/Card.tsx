import * as React from "react";
import clsx from "clsx";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  as?: keyof JSX.IntrinsicElements;
  hover?: boolean;
  padded?: boolean;
};

export function Card({
  as: Tag = "div",
  className,
  children,
  hover = true,
  padded = true,
  ...props
}: CardProps) {
  return (
    <Tag
      className={clsx(
        "rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-900 shadow-sm",
        hover && "transition-shadow hover:shadow-md",
        padded && "p-4 md:p-6",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;
export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={clsx("mb-3", className)} {...props} />;
}

type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement>;
export function CardTitle({ className, ...props }: CardTitleProps) {
  return <h3 className={clsx("text-lg font-semibold", className)} {...props} />;
}

type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;
export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <p className={clsx("text-sm text-zinc-600 dark:text-zinc-400", className)} {...props} />;
}

type CardContentProps = React.HTMLAttributes<HTMLDivElement>;
export function CardContent({ className, ...props }: CardContentProps) {
  return <div className={clsx("space-y-3", className)} {...props} />;
}

type CardFooterProps = React.HTMLAttributes<HTMLDivElement>;
export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={clsx("mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-800/60", className)} {...props} />;
}
