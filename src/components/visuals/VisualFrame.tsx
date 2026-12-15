import type { ReactNode } from "react";

export function VisualFrame({ title, caption, children, controls }: { title: string; caption?: ReactNode; children: ReactNode; controls?: ReactNode }) {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <p className="eyebrow">Visualización interactiva</p>
        <p className="text-xs text-parchment-faint">{title}</p>
      </div>
      <div className="bg-ink/50 p-3">{children}</div>
      {controls && <div className="space-y-3 border-t border-line px-5 py-4">{controls}</div>}
      {caption && <div className="border-t border-line px-5 py-3 text-sm text-parchment-dim">{caption}</div>}
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex justify-between text-sm">
        <span className="text-parchment-dim">{label}</span>
        <span className="font-mono text-accent-deep">{display ?? value}</span>
      </span>
      <input type="range" className="w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
