// Small shared building blocks for the phone screens.
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Primary({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`w-full rounded-2xl bg-accent px-4 py-3.5 text-base font-semibold text-accent-ink transition active:scale-[0.98] disabled:opacity-40 ${className}`}
      {...props}
    />
  );
}

export function Secondary({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`w-full rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-ink transition active:scale-[0.98] ${className}`}
      {...props}
    />
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface p-4 ${className}`}>{children}</div>;
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold tracking-wide text-accent uppercase">{children}</p>;
}

export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2.5 overflow-hidden rounded-full bg-surface-2"
    >
      <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export function Row({ label, value, strong = false }: { label: ReactNode; value: ReactNode; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-3 py-1.5 ${strong ? "font-semibold" : ""}`}>
      <span className={strong ? "" : "text-muted"}>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={`size-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2.4}>
      <path d="M5 10.5l3.2 3.2L15 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AppMark({ className = "size-7" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid place-items-center rounded-xl bg-accent text-accent-ink ${className}`}>
      <Check className="size-4" />
    </span>
  );
}
