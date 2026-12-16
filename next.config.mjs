/** @type {import('next').NextConfig} */
const isExport = process.env.NEXT_EXPORT === "1";
// Ruta base opcional (p. ej. al publicar como página estática dentro de un visor)
const basePath = process.env.LUMEN_BASE_PATH || "";
const nextConfig = {
  reactStrictMode: true,
  // Permite builds en paralelo en carpetas distintas (NEXT_DIST_DIR=.next-x)
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(basePath ? { basePath } : {}),
  // NEXT_EXPORT=1 genera un sitio estático (para verlo como página web sin servidor)
  ...(isExport ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};
export default nextConfig;
