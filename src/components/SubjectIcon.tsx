import { Atom, Code2, Cpu, FlaskConical, Languages, Ruler, Sigma } from "lucide-react";
import type { Subject } from "@/lib/types";

const ICONS = { sigma: Sigma, atom: Atom, flask: FlaskConical, code: Code2, ruler: Ruler, languages: Languages, cpu: Cpu };

export function SubjectIcon({ subject, size = 44 }: { subject: Subject; size?: number }) {
  const Icon = ICONS[subject.icon];
  return (
    <span
      className="relative inline-grid shrink-0 place-items-center overflow-hidden rounded-2xl"
      style={{ width: size, height: size, background: `linear-gradient(145deg, color-mix(in srgb, ${subject.accent} 33%, transparent), color-mix(in srgb, ${subject.accent} 18%, transparent))`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${subject.accent} 33%, transparent)` }}
    >
            <Icon className="relative text-parchment/80" size={size * 0.48} strokeWidth={1.7} />
    </span>
  );
}
