"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type PdfDoc = { numPages: number; getPage: (n: number) => Promise<PdfPage>; destroy: () => Promise<void> };
type PdfPage = {
  getViewport: (o: { scale: number }) => { width: number; height: number };
  render: (o: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => { promise: Promise<void> };
};

/**
 * Visor de PDF con pdf.js: dibuja cada página en un canvas, así funciona igual
 * en computador y en teléfonos (muchos navegadores móviles no muestran PDF en una página).
 */
export function PdfView({ blob }: { blob: Blob }) {
  const [doc, setDoc] = useState<PdfDoc | null>(null);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let loaded: PdfDoc | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
        const data = new Uint8Array(await blob.arrayBuffer());
        loaded = (await pdfjs.getDocument({ data }).promise) as unknown as PdfDoc;
        if (!cancelled) setDoc(loaded);
      } catch {
        if (!cancelled) setError("No pudimos abrir este PDF. Prueba con «Abrir aparte».");
      }
    })();
    return () => {
      cancelled = true;
      void loaded?.destroy();
    };
  }, [blob]);

  if (error) return <div className="grid flex-1 place-items-center px-6 text-center text-parchment-dim">{error}</div>;
  if (!doc) return <div className="grid flex-1 place-items-center text-parchment-faint">Abriendo…</div>;

  return (
    <div className="relative flex-1 overflow-auto bg-surface-3" ref={wrap}>
      <div className="mx-auto flex flex-col items-center gap-3 py-4" style={{ width: `${zoom * 100}%`, minWidth: "100%" }}>
        {Array.from({ length: doc.numPages }, (_, i) => (
          <PdfPageCanvas key={i} doc={doc} n={i + 1} zoom={zoom} />
        ))}
      </div>
      <div className="sticky bottom-3 left-0 flex justify-center">
        <div className="flex items-center gap-1 rounded-full border border-line bg-surface/95 p-1 shadow-soft backdrop-blur">
          <button onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-parchment/10" aria-label="Alejar">
            <Minus size={16} />
          </button>
          <span className="w-12 text-center font-mono text-xs">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(3, z + 0.2))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-parchment/10" aria-label="Acercar">
            <Plus size={16} />
          </button>
          <span className="px-2 text-xs text-parchment-dim">{doc.numPages} pág.</span>
        </div>
      </div>
    </div>
  );
}

/** Página que se dibuja solo cuando aparece en pantalla (los libros largos no se cargan de golpe). */
function PdfPageCanvas({ doc, n, zoom }: { doc: PdfDoc; n: number; zoom: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(n <= 2);
  const [ratio, setRatio] = useState(1.414);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    (async () => {
      const page = await doc.getPage(n);
      const canvas = ref.current;
      if (!canvas || cancelled) return;
      const base = page.getViewport({ scale: 1 });
      setRatio(base.height / base.width);
      const cssWidth = canvas.parentElement?.clientWidth ?? 360;
      const scale = (cssWidth / base.width) * Math.min(window.devicePixelRatio || 1, 2);
      const vp = page.getViewport({ scale });
      canvas.width = vp.width;
      canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext("2d")!, viewport: vp }).promise;
    })();
    return () => {
      cancelled = true;
    };
  }, [visible, doc, n, zoom]);

  return (
    <div className="w-[94%] max-w-3xl">
      <canvas ref={ref} className="w-full rounded-sm bg-white shadow-soft" style={{ aspectRatio: `1 / ${ratio}` }} aria-label={`Página ${n}`} />
    </div>
  );
}
