import { TOPIC_EXTRAS } from "../src/lib/data/lessons";
let total = 0, staticScenes = 0, onlyFormula: string[] = [];
for (const [id, ex] of Object.entries(TOPIC_EXTRAS as Record<string, any>)) {
  (ex.lesson || []).forEach((s: any, i: number) => {
    total++;
    const shapes = (s.els || []).filter((e: any) => !["formula", "text"].includes(e.t));
    if (i > 0 && shapes.length === 0) { staticScenes++; onlyFormula.push(`${id}#${i + 1}${s.clear ? "(clear)" : ""}`); }
  });
}
console.log("escenas", total, "· solo fórmula/texto (sin dibujo nuevo):", staticScenes);
console.log(onlyFormula.join(" "));
