import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export const fieldControlClass =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-[0.95rem] " +
  "text-ink placeholder:text-slate-400 transition-colors duration-300 " +
  "focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10 " +
  "aria-[invalid=true]:border-red-400 aria-[invalid=true]:focus:ring-red-500/10";

export function Field({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-brand-600" aria-hidden>
            *
          </span>
        ) : null}
      </label>

      {children}

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
