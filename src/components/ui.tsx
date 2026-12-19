"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-deep shadow-glow",
  secondary: "bg-surface text-parchment border border-line hover:border-accent/60 hover:bg-surface-2",
  ghost: "text-parchment-dim hover:text-parchment hover:bg-parchment/5",
  danger: "bg-terra-soft text-terra-deep border border-terra/40 hover:bg-terra hover:text-white",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[0.95rem] font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

export function Button({
  variant = "primary",
  className,
  full,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; full?: boolean }) {
  return <button className={clsx(base, variants[variant], full && "w-full", className)} {...props} />;
}

export function LinkButton({
  variant = "primary",
  className,
  full,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; full?: boolean }) {
  return <Link className={clsx(base, variants[variant], full && "w-full", className)} {...props} />;
}

export function ProgressBar({ value, color = "rgb(var(--accent))", className, height = 6 }: { value: number; color?: string; className?: string; height?: number }) {
  return (
    <div className={clsx("w-full overflow-hidden rounded-full bg-parchment/10", className)} style={{ height }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, color-mix(in srgb, ${color} 67%, transparent), ${color})` }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%` }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 56,
  stroke = 5,
  color = "rgb(var(--accent))",
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgb(var(--text) / 0.1)" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - Math.max(0, Math.min(1, value))) }}
          transition={{ type: "spring", stiffness: 60, damping: 18 }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-xs font-semibold">{children}</div>
    </div>
  );
}

export function Chip({ children, color, className }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span
      className={clsx("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold", className)}
      style={{ borderColor: `color-mix(in srgb, ${color ?? "rgb(var(--text))"} 33%, transparent)`, color: color ?? "rgb(var(--text-dim))", background: `color-mix(in srgb, ${color ?? "rgb(var(--text))"} 8%, transparent)` }}
    >
      {children}
    </span>
  );
}

export function SectionTitle({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
        <h2 className="font-serif text-2xl leading-tight">
          {/* la última palabra del título va en cursiva y en terracota para que resalte */}
          {title.includes(" ") ? (
            <>
              {title.slice(0, title.lastIndexOf(" ") + 1)}
              <em>{title.slice(title.lastIndexOf(" ") + 1)}</em>
            </>
          ) : (
            title
          )}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function Difficulty({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Dificultad ${level} de 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={clsx("h-1.5 w-3 rounded-full", n <= level ? "bg-terra-deep" : "bg-parchment/15")} />
      ))}
    </span>
  );
}

export const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={clsx("relative h-7 w-12 shrink-0 rounded-full transition", checked ? "bg-accent" : "bg-parchment/20")}
    >
      <span className={clsx("absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all", checked ? "left-[1.4rem]" : "left-0.5")} />
    </button>
  );
}
