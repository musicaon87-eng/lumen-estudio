import { dimGeometry, shapePath } from "./geometry";
import { SHEET, STYLE_INFO, type MEl } from "./types";

/** SVG autónomo (colores fijos, unidades en mm) para descargar o convertir a PNG. */
export function buildSVG(els: MEl[], ink = "#2C2A28"): string {
  const body = els
    .map((e) => {
      const st = STYLE_INFO[e.style];
      const dash = st.dash ? ` stroke-dasharray="${st.dash}"` : "";
      if (e.kind === "dim") {
        const g = dimGeometry(e);
        const arrow = (tip: { x: number; y: number }, dir: number) =>
          `<path d="M ${tip.x} ${tip.y} L ${tip.x + g.u.x * 2.6 * dir + g.n.x * 0.8} ${tip.y + g.u.y * 2.6 * dir + g.n.y * 0.8} L ${tip.x + g.u.x * 2.6 * dir - g.n.x * 0.8} ${tip.y + g.u.y * 2.6 * dir - g.n.y * 0.8} Z" fill="${ink}"/>`;
        return `<path d="${shapePath(e)}" fill="none" stroke="${ink}" stroke-width="0.25"/>${arrow(g.a2, 1)}${arrow(g.b2, -1)}<text x="${g.textPos.x}" y="${g.textPos.y}" font-size="3.6" font-family="Arial" text-anchor="middle" dominant-baseline="middle" fill="${ink}" transform="rotate(${g.ang} ${g.textPos.x} ${g.textPos.y})">${g.value}</text>`;
      }
      return `<path d="${shapePath(e)}" fill="none" stroke="${ink}" stroke-width="${st.width}" stroke-linecap="round"${dash}/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SHEET.w}mm" height="${SHEET.h}mm" viewBox="0 0 ${SHEET.w} ${SHEET.h}"><rect width="100%" height="100%" fill="#ffffff"/>${body}</svg>`;
}

function download(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function downloadSVG(els: MEl[], name: string) {
  const url = URL.createObjectURL(new Blob([buildSVG(els)], { type: "image/svg+xml" }));
  download(url, `${name}.svg`);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function downloadPNG(els: MEl[], name: string, pxPerMm = 8) {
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
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(buildSVG(els))}`;
}
