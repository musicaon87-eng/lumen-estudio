import { notFound } from "next/navigation";
import { SceneView } from "@/components/ingles/SceneView";
import { SCENES, getScene } from "@/lib/data/ingles/escenas";

export function generateStaticParams() {
  return SCENES.map((s) => ({ escena: s.id }));
}

export default async function EscenaPage({ params }: { params: Promise<{ escena: string }> }) {
  const { escena } = await params;
  const scene = getScene(escena);
  if (!scene) notFound();
  return <SceneView id={scene.id} />;
}
