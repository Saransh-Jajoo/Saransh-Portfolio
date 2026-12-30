import { Grid, KEYS, palette } from "@/graphics/engine/kit";
import type { SceneModule } from "@/graphics/engine/types";

const P = palette([
  "#080a10",
  "#18203e",
  "#4169ff",
  "#65cfff",
  "#f9d77e",
  "#8a79d8",
  "#ffb35c",
]);

export const meta = {
  slug: "omnichannel",
  name: "AURA-CX Orchestrator",
  category: "projects",
  cols: 96,
  rows: 30,
  fps: 12,
  palette: P,
};

export function create() {
  const g = new Grid(meta.cols, meta.rows);
  const channels = [
    { name: "EMAIL_INBOX", y: 6 },
    { name: "SOCIAL_FEED", y: 13 },
    { name: "MANUAL_FORM", y: 20 },
  ];

  return (t: number) => {
    g.clear();
    g.box(0, 0, meta.cols, meta.rows, KEYS[1]);
    g.text(3, 1, "AURA-CX // MULTI-CHANNEL COMPLAINT INTELLIGENCE & GOLDEN PROFILE", KEYS[3]);

    channels.forEach((c, i) => {
      g.box(4, c.y, 16, 4, KEYS[2]);
      g.text(6, c.y + 1, c.name, KEYS[4]);
      g.line(20, c.y + 2, 34, 14, "─", KEYS[1]);
      const u = ((t * 0.9 + i * 0.3) % 1);
      const px = Math.round(20 + (34 - 20) * u);
      const py = Math.round(c.y + 2 + (14 - (c.y + 2)) * u);
      g.set(px, py, "●", KEYS[3]);
    });

    g.box(34, 6, 28, 17, KEYS[5]);
    g.text(37, 8, "GOLDEN PROFILE (>0.92)", KEYS[4]);
    g.text(37, 11, "CHROMADB VECTOR DB", KEYS[3]);
    g.text(37, 14, "POSTGRESQL STORE", KEYS[6]);
    g.text(37, 17, "LLM TRIAGE PIPELINE", KEYS[3]);

    g.box(70, 8, 22, 6, KEYS[2]);
    g.text(72, 10, "SENTIMENT / CLASS", KEYS[4]);
    g.box(70, 16, 22, 6, KEYS[2]);
    g.text(72, 18, "CLUSTER / ESCALATE", KEYS[6]);

    g.line(62, 11, 70, 11, Math.sin(t * 4) > 0 ? "═" : "─", KEYS[3]);
    g.line(62, 18, 70, 18, Math.cos(t * 4) > 0 ? "═" : "─", KEYS[5]);

    g.text(
      3,
      meta.rows - 2,
      "COSINE SIM > 0.92  |  5 AUTOMATED LLM STAGES  |  FASTAPI + VECTOR DB",
      KEYS[4],
    );
    return g.frame();
  };
}

export const explain =
  "Three feedback channels (Email, Social Media, Manual Submissions) converge into an embedding-based Golden Profile identity-resolution hub (>0.92 cosine similarity) backed by ChromaDB and PostgreSQL, driving automated LLM sentiment, classification, clustering, priority scoring, and escalation.";

export const source = `const channels = [
  { name: "EMAIL_INBOX", y: 6 },
  { name: "SOCIAL_FEED", y: 13 },
  { name: "MANUAL_FORM", y: 20 },
];

return (t) => {
  g.clear();
  channels.forEach((c, i) => {
    g.box(4, c.y, 16, 4, KEYS[2]);
    g.text(6, c.y + 1, c.name, KEYS[4]);
    g.line(20, c.y + 2, 34, 14, "─", KEYS[1]);
    const u = (t * 0.9 + i * 0.3) % 1;
    g.set(20 + (34 - 20) * u, c.y + 2 + (14 - c.y - 2) * u, "●", KEYS[3]);
  });
  g.box(34, 6, 28, 17, KEYS[5]);
  g.text(37, 8, "GOLDEN PROFILE (>0.92)", KEYS[4]);
  return g.frame();
};`;

const sceneModule: SceneModule = {
  meta,
  default: create,
  explain,
  source,
};

export default sceneModule;
