/**
 * Fondo «Soft Academic / Pastel Study»: crema suave con acuarelas pastel muy tenues
 * (salvia, azul suave, lavanda, terracota). Nada compite con el contenido.
 */
export function PaintedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <div className="absolute -left-[18vmax] -top-[22vmax] h-[60vmax] w-[60vmax] rounded-full" style={{ background: "radial-gradient(circle, rgb(var(--accent) / 0.16) 0%, rgb(var(--ink) / 0) 65%)" }} />
      <div className="absolute -right-[20vmax] -top-[10vmax] h-[55vmax] w-[55vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(184,169,201,0.16) 0%, rgb(var(--ink) / 0) 65%)" }} />
      <div className="absolute -bottom-[25vmax] left-[10vw] h-[60vmax] w-[60vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(123,155,176,0.12) 0%, rgb(var(--ink) / 0) 65%)" }} />
      <div className="absolute -bottom-[15vmax] -right-[15vmax] h-[45vmax] w-[45vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(212,165,154,0.14) 0%, rgb(var(--ink) / 0) 65%)" }} />
    </div>
  );
}
