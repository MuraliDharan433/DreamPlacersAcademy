import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium " +
  "transition-[transform,background-color,color,box-shadow,border-color] duration-300 " +
  "ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform " +
  "hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_8px_24px_-8px_rgb(37_99_235/0.6)] hover:bg-brand-700",
  secondary:
    "border border-slate-200 bg-white text-ink hover:border-slate-300 hover:bg-slate-50",
  ghost: "text-ink hover:bg-slate-100",
  inverse:
    "border border-white/15 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> {
  href?: never;
}

interface ButtonAsLink extends CommonProps {
  href: string;
  external?: boolean;
  "aria-label"?: string;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    const { href, external, ...rest } = props as ButtonAsLink;
    const isExternal = external ?? /^https?:|^mailto:|^tel:|^#/.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={rest["aria-label"]}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} aria-label={rest["aria-label"]}>
        {children}
      </Link>
    );
  }

  // Strip the styling props so only real button attributes reach the DOM.
  const {
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    ...buttonProps
  } = props as ButtonAsButton;

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
