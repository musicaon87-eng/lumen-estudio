"use client";

import { motion } from "framer-motion";

/** Ilustración de escritorio cozy: lámpara encendida, libros, taza humeante, cuaderno y planta. */
export function DeskIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 240" className={className} role="img" aria-label="Escritorio de estudio iluminado por una lámpara">
      <defs>
        <radialGradient id="lampLight" cx="0.3" cy="0.25" r="0.75">
          <stop offset="0" stopColor="#F3E3B5" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="rgb(var(--accent))" stopOpacity="0.18" />
          <stop offset="1" stopColor="rgb(var(--ink))" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="desk" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#E9DCCB" />
          <stop offset="1" stopColor="rgb(var(--ink-2))" />
        </linearGradient>
      </defs>

      {/* luz */}
      <motion.ellipse cx="120" cy="150" rx="170" ry="110" fill="url(#lampLight)" animate={{ opacity: [0.85, 1, 0.85] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />

      {/* escritorio */}
      <rect x="0" y="190" width="360" height="50" fill="url(#desk)" />
      <rect x="0" y="188" width="360" height="4" fill="#DCCBB6" />

      {/* lámpara */}
      <g>
        <rect x="52" y="182" width="44" height="8" rx="3" fill="rgb(var(--surface))" stroke="rgb(var(--accent))" strokeOpacity="0.5" />
        <path d="M74 182 L92 120 L64 78" stroke="rgb(var(--accent))" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="92" cy="120" r="4" fill="rgb(var(--accent))" />
        <path d="M40 92 L88 64 L98 80 L54 112 Z" fill="rgb(var(--accent))" />
        <path d="M54 112 L98 80" stroke="#F3E3B5" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="76" cy="98" rx="10" ry="4" transform="rotate(-33 76 98)" fill="#FFF6E0" opacity="0.9" />
      </g>

      {/* libros apilados */}
      <g>
        <rect x="150" y="174" width="96" height="16" rx="2" fill="rgb(var(--terra))" />
        <rect x="156" y="160" width="86" height="14" rx="2" fill="rgb(var(--accent))" />
        <rect x="146" y="146" width="92" height="14" rx="2" fill="rgb(var(--sky))" />
        <rect x="150" y="178" width="96" height="2" fill="rgb(var(--accent))" opacity="0.6" />
        <rect x="160" y="164" width="80" height="2" fill="rgb(var(--accent))" opacity="0.6" />
        <rect x="150" y="150" width="84" height="2" fill="rgb(var(--accent))" opacity="0.6" />
      </g>

      {/* cuaderno abierto */}
      <g transform="translate(150 126) rotate(-4)">
        <path d="M0 18 Q24 10 48 18 L48 0 Q24 -8 0 0 Z" fill="#FFFFFF" />
        <path d="M48 18 Q72 10 96 18 L96 0 Q72 -8 48 0 Z" fill="#DCD2BF" />
        <path d="M8 6 H40 M8 11 H36 M56 6 H88 M56 11 H80" stroke="rgb(var(--text-faint))" strokeWidth="1" />
        <path d="M60 2 L86 -10" stroke="rgb(var(--accent))" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* taza */}
      <g>
        <path d="M268 160 h34 v22 a10 10 0 0 1 -10 10 h-14 a10 10 0 0 1 -10 -10 z" fill="rgb(var(--accent))" />
        <path d="M302 166 a8 8 0 0 1 0 16" stroke="rgb(var(--accent))" strokeWidth="4" fill="none" />
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${276 + i * 8} 152 q -5 -8 0 -16 q 5 -8 0 -16`}
            stroke="rgb(var(--text-faint))"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: [0, 0.5, 0], y: [4, -6, -12] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.9 }}
          />
        ))}
      </g>

      {/* planta */}
      <g>
        <path d="M318 190 l-6 -22 h24 l-6 22 z" fill="rgb(var(--terra))" />
        <path d="M324 168 C 318 150 304 146 298 150 C 306 152 314 160 324 168 Z" fill="rgb(var(--accent))" />
        <path d="M324 168 C 326 146 338 136 346 138 C 340 144 332 154 324 168 Z" fill="rgb(var(--accent-deep))" />
        <path d="M324 168 C 322 154 326 140 330 132" stroke="rgb(var(--accent-deep))" strokeWidth="2" fill="none" />
      </g>
    </svg>
  );
}
