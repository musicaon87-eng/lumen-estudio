// Exporta todo el contenido (materias, temas, explicaciones, ejercicios, Flash y dibujos) a JSON.
import { writeFileSync } from "node:fs";
import { SUBJECTS } from "../src/lib/data/subjects";
import { FLASH_BANK } from "../src/lib/data/flash";
import { DRAWINGS } from "../src/lib/data/drawings";
import { TOPIC_EXTRAS } from "../src/lib/data/lessons";

const out = SUBJECTS.map((s) => ({
  ...s,
  flash: FLASH_BANK[s.id],
  topics: s.topics.map((t) => ({ ...t, example: TOPIC_EXTRAS[t.id]?.example, lesson: TOPIC_EXTRAS[t.id]?.lesson.map((sc) => ({ title: sc.title, keywords: sc.keywords, say: sc.say })), drawingSteps: t.drawing ? DRAWINGS[t.drawing].steps.map((st) => ({ title: st.title, explanation: st.explanation, measure: st.measure, tool: st.tool })) : undefined, drawingTitle: t.drawing ? DRAWINGS[t.drawing].title : undefined })),
}));
writeFileSync(process.argv[2] ?? "contenido.json", JSON.stringify(out, null, 1));
console.log("ok", out.length, "materias,", out.reduce((a, s) => a + s.topics.length, 0), "temas");
