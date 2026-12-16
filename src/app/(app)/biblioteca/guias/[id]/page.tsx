import { notFound } from "next/navigation";
import { GuideView } from "@/components/guias/GuideView";
import { GUIDES, getGuide } from "@/lib/data/guias";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ id: g.id }));
}

export default async function GuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const guide = getGuide(id);
  if (!guide) notFound();
  return <GuideView guide={guide} />;
}
