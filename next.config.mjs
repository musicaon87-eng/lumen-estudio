/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Permite builds en paralelo en carpetas distintas (NEXT_DIST_DIR=.next-x)
  distDir: process.env.NEXT_DIST_DIR || ".next",
};
export default nextConfig;
