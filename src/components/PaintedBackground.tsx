/**
 * Fondo «Enfoque»: color de base (cálido o frío) teñido suavemente con el acento elegido,
 * con dos halos del mismo acento para que la paleta personalizada se note sin distraer.
 */
export function PaintedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <div className="absolute inset-0" style={{ background: "rgb(var(--accent) / 0.05)" }} />
      <div className="absolute -left-[20vmax] -top-[24vmax] h-[64vmax] w-[64vmax] rounded-full" style={{ background: "radial-gradient(circle, rgb(var(--accent) / 0.20) 0%, rgb(var(--accent) / 0) 65%)" }} />
      <div className="absolute -bottom-[26vmax] -right-[18vmax] h-[56vmax] w-[56vmax] rounded-full" style={{ background: "radial-gradient(circle, rgb(var(--accent) / 0.12) 0%, rgb(var(--accent) / 0) 65%)" }} />
    </div>
  );
}
