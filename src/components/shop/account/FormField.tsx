import type { InputHTMLAttributes, ReactNode } from "react";

export const inputClass =
  "input w-full rounded-[10px] border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)] focus:bg-white focus:shadow-[var(--focus-ring)]";

export const cardClass = "rounded-[18px] border border-[var(--border)] bg-white p-5 sm:p-6";

type FieldProps = {
  label: string;
  error?: string;
  hint?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>;

export function Field({ label, error, hint, id, className, ...rest }: FieldProps) {
  const inputId = id || `field-${rest.name}`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        className={`${inputClass} ${error ? "border-red-400" : ""} ${className || ""}`}
        {...rest}
      />
      {hint ? <p className="text-xs text-[var(--muted)]">{hint}</p> : null}
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

export function Alert({
  kind = "error",
  children,
}: {
  kind?: "error" | "success" | "info";
  children: ReactNode;
}) {
  const styles = {
    error: "border-red-200 bg-red-50 text-red-800",
    success: "border-[rgb(109_140_84_/_28%)] bg-[rgb(109_140_84_/_10%)] text-[var(--primary)]",
    info: "border-amber-200 bg-amber-50 text-amber-900",
  }[kind];
  return (
    <div role={kind === "error" ? "alert" : "status"} className={`rounded-[10px] border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  );
}
