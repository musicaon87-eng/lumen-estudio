import { dimGeometry, shapePath } from "./geometry";
import { SHEET, STYLE_INFO, type MEl } from "./types";

/** SVG autónomo (colores fijos, unidades en mm) para descargar o convertir a PNG. */
export interface SheetMeta {
  title?: string;
  name?: string;
  sheetNo?: number;
  date?: string;
}

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Recuadro + cajetín de la lámina como texto SVG (mismas medidas que en pantalla). */
function frameSVG(ink: string, meta: SheetMeta): string {
  const F = { x: 10, y: 5, w: SHEET.w - 15, h: SHEET.h - 10 };
  const C = { x: SHEET.w - 67, y: SHEET.h - 22, w: 62, h: 17 };
  const r1 = C.y + C.h * 0.42, c1 = C.x + C.w * 0.5, c2 = C.x + C.w * 0.74;
  const t = (x: number, y: number, s: string, size: number, bold = false) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-family="Arial" font-style="italic" letter-spacing="0.12" font-weight="${bold ? 700 : 400}" fill="${ink}">${esc(s)}</text>`;
  return [
    `<rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="none" stroke="${ink}" stroke-width="0.5"/>`,
    `<rect x="${C.x}" y="${C.y}" width="${C.w}" height="${C.h}" fill="#FBF8F1" stroke="${ink}" stroke-width="0.5"/>`,
    `<path d="M${C.x} ${r1} H${C.x + C.w} M${c1} ${r1} V${C.y + C.h} M${c2} ${r1} V${C.y + C.h}" stroke="${ink}" stroke-width="0.25"/>`,
    t(C.x + 1.5, C.y + 2.5, "TÍTULO", 1.5),
    t(C.x + 1.5, r1 - 1.4, (meta.title ?? "Hoja libre").toUpperCase(), 2.4, true),
    meta.date ? `<text x="${C.x + C.w - 1.5}" y="${C.y + 2.5}" font-size="1.5" font-family="Arial" text-anchor="end" fill="${ink}">${esc(meta.date)}</text>` : "",
    t(C.x + 1.5, r1 + 2.4, "DIBUJÓ", 1.5),
    t(C.x + 1.5, C.y + C.h - 1.6, meta.name ?? "Estudiante", 2.1),
    t(c1 + 1.2, r1 + 2.4, "ESCALA", 1.5),
    t(c1 + 1.2, C.y + C.h - 1.6, "1:1", 2.1, true),
    t(c2 + 1.2, r1 + 2.4, "LÁMINA", 1.5),
    t(c2 + 1.2, C.y + C.h - 1.6, `N° ${meta.sheetNo ?? 1}`, 2.1, true),
  ].join("");
}

export function buildSVG(els: MEl[], ink = "#2B2D33", meta: SheetMeta = {}): string {
  const body = els
    .map((e) => {
      const st = STYLE_INFO[e.style];
      const dash = st.dash ? ` stroke-dasharray="${st.dash}"` : "";
      if (e.kind === "dim") {
        const g = dimGeometry(e);
        const arrow = (tip: { x: number; y: number }, dir: number) =>
          `<path d="M ${tip.x} ${tip.y} L ${tip.x + g.u.x * 2.6 * dir + g.n.x * 0.8} ${tip.y + g.u.y * 2.6 * dir + g.n.y * 0.8} L ${tip.x + g.u.x * 2.6 * dir - g.n.x * 0.8} ${tip.y + g.u.y * 2.6 * dir - g.n.y * 0.8} Z" fill="${ink}"/>`;
        return `<path d="${shapePath(e)}" fill="none" stroke="${ink}" stroke-width="0.25"/>${arrow(g.a2, 1)}${arrow(g.b2, -1)}<text x="${g.textPos.x}" y="${g.textPos.y}" font-size="3.5" font-family="Arial" font-style="italic" text-anchor="middle" dominant-baseline="middle" fill="${ink}" transform="rotate(${g.ang} ${g.textPos.x} ${g.textPos.y})">${g.value}</text>`;
      }
      return `<path d="${shapePath(e)}" fill="none" stroke="${ink}" stroke-width="${st.width}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SHEET.w}mm" height="${SHEET.h}mm" viewBox="0 0 ${SHEET.w} ${SHEET.h}"><rect width="100%" height="100%" fill="#FBF8F1"/>${frameSVG(ink, meta)}${body}</svg>`;
}

function download(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function downloadSVG(els: MEl[], name: string, meta: SheetMeta = {}) {
  const url = URL.createObjectURL(new Blob([buildSVG(els, undefined, meta)], { type: "image/svg+xml" }));
  download(url, `${name}.svg`);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function downloadPNG(els: MEl[], name: string, meta: SheetMeta = {}, pxPerMm = 8) {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = SHEET.w * pxPerMm;
    canvas.height = SHEET.h * pxPerMm;
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((b) => {
      if (!b) return;
      const url = URL.createObjectURL(b);
      download(url, `${name}.png`);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
  };
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(buildSVG(els, undefined, meta))}`;
}
