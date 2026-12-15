import type { VisualId } from "@/lib/types";
import { AreaVisual } from "./AreaVisual";
import { NewtonVisual } from "./NewtonVisual";
import { OhmVisual } from "./OhmVisual";
import { RecursionVisual, SeriesParallelVisual, StoichVisual } from "./MoreVisuals";
import { TangentVisual } from "./TangentVisual";

const MAP: Record<VisualId, () => React.JSX.Element> = {
  tangente: TangentVisual,
  area: AreaVisual,
  ohm: OhmVisual,
  newton: NewtonVisual,
  estequiometria: StoichVisual,
  recursion: RecursionVisual,
  "serie-paralelo": SeriesParallelVisual,
};

export function TopicVisual({ id }: { id: VisualId }) {
  const C = MAP[id];
  return <C />;
}
