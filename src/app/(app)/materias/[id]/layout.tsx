import { SUBJECTS } from "@/lib/data/subjects";

/** Rutas conocidas de antemano: permiten exportar la app como sitio estático. */
export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ id: s.id }));
}

export default function MateriaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
