"use client";

import { useEffect, useRef, useState } from "react";
import { skillCategories } from "@/lib/data";
import { AsciiScenePanel } from "@/graphics/components/AsciiScenePanel";

const CANVAS_W = 720;
const CANVAS_H = 260;

const HUBS = skillCategories.map((cat, idx) => {
  const angle = (idx / skillCategories.length) * Math.PI * 2 - Math.PI / 2;
  return {
    id: cat.id,
    title: cat.title,
    color: cat.accent,
    x: CANVAS_W / 2 + Math.cos(angle) * 210,
    y: CANVAS_H / 2 + Math.sin(angle) * 86,
  };
});

export function SkillsExplorer() {
  const [activeId, setActiveId] = useState<string>(skillCategories[1].id);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeDomain =
    skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];

  // Interactive Pixel Constellation Canvas connecting all 6 technical domains
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let paintedOnce = false;

    const draw = (now: number) => {
      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
      if (paintedOnce && document.hidden) return;
      paintedOnce = true;

      const t = reduced ? 0 : now * 0.001;

      ctx.fillStyle = "#060B19";
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Grid
      ctx.strokeStyle = "rgba(86, 216, 255, 0.05)";
      for (let x = 0; x < CANVAS_W; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_H);
        ctx.stroke();
      }
      for (let y = 0; y < CANVAS_H; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_W, y);
        ctx.stroke();
      }

      // Spokes & animated signal packets
      HUBS.forEach((h, i) => {
        const isCurrent = h.id === activeId;
        ctx.strokeStyle = isCurrent ? h.color : "rgba(86, 216, 255, 0.22)";
        ctx.lineWidth = isCurrent ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(CANVAS_W / 2, CANVAS_H / 2);
        ctx.lineTo(h.x, h.y);
        ctx.stroke();

        const u = (t * 0.65 + i * 0.18) % 1;
        const px = CANVAS_W / 2 + (h.x - CANVAS_W / 2) * u;
        const py = CANVAS_H / 2 + (h.y - CANVAS_H / 2) * u;
        ctx.fillStyle = h.color;
        ctx.fillRect(px - 2, py - 2, 4, 4);
      });

      // Hub nodes
      ctx.textAlign = "center";
      HUBS.forEach((h) => {
        const isCurrent = h.id === activeId;
        ctx.fillStyle = isCurrent ? h.color : "#162447";
        ctx.fillRect(h.x - 9, h.y - 9, 18, 18);
        ctx.strokeStyle = h.color;
        ctx.lineWidth = isCurrent ? 2 : 1;
        ctx.strokeRect(h.x - 12, h.y - 12, 24, 24);

        ctx.fillStyle = isCurrent ? "#FECC1B" : "#F4F5FA";
        ctx.font = "bold 10px monospace";
        ctx.fillText(h.title.toUpperCase(), h.x, h.y - 18);
      });

      // Center core badge
      ctx.fillStyle = "#0D1734";
      ctx.fillRect(CANVAS_W / 2 - 46, CANVAS_H / 2 - 14, 92, 28);
      ctx.strokeStyle = "#56D8FF";
      ctx.lineWidth = 1;
      ctx.strokeRect(CANVAS_W / 2 - 46, CANVAS_H / 2 - 14, 92, 28);
      ctx.fillStyle = "#FECC1B";
      ctx.font = "bold 10px monospace";
      ctx.fillText("SARANSH.EXE", CANVAS_W / 2, CANVAS_H / 2 + 4);
      ctx.textAlign = "left";
    };

    draw(performance.now());
    return () => cancelAnimationFrame(raf);
  }, [activeId]);

  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * CANVAS_W;
    const cy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * CANVAS_H;

    let closest: (typeof HUBS)[number] | null = null;
    let bestDist = 64;
    for (const h of HUBS) {
      const d = Math.hypot(cx - h.x, cy - h.y);
      if (d < bestDist) {
        bestDist = d;
        closest = h;
      }
    }
    if (closest) {
      setActiveId(closest.id);
    }
  }

  return (
    <main className="mx-auto max-w-[1400px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Header + Interactive Constellation */}
      <section className="glass-panel rounded-2xl p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
          {"// 03 • CONNECTED TECHNICAL ECOSYSTEM"}
        </p>
        <h1 className="pixel-title mt-2 text-2xl font-bold text-ink sm:text-4xl">
          SKILLS &amp; ENGINEERING STACK
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
          Synced directly to my engineering stack across six core domains—from
          Python, PyTorch, and YOLO/GenAI pipelines to FastAPI backends, AWS
          SageMaker MLOps, and ESP32/ESP8266 embedded IoT systems. Click any
          node or domain card to inspect.
        </p>

        {/* Clickable Constellation Map */}
        <div className="mt-6 overflow-hidden rounded-xl border border-white/12 bg-[#060B19]">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            aria-label="Interactive 6-domain technical stack constellation — click any domain hub to inspect"
            className="pixelated mx-auto block h-auto w-full max-w-[900px] cursor-pointer"
          />
        </div>
      </section>

      {/* Active Domain Spotlight + Live Neural Scene */}
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="glass-panel flex flex-col justify-between rounded-2xl p-6">
          <div>
            <span
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: activeDomain.accent }}
            >
              {`${activeDomain.code} // ACTIVE DOMAIN`}
            </span>
            <h2 className="pixel-title mt-2 text-2xl font-bold text-ink">
              {activeDomain.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              {activeDomain.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeDomain.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-cyan/35 bg-cyan/10 px-3.5 py-2 font-mono text-xs font-medium text-ink"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-muted">
            {`${activeDomain.items.length} core technologies · Applied across internship & project deployments`}
          </p>
        </section>

        <AsciiScenePanel
          sceneId="neural-network"
          showSourceToggle
          subtitle="NEURAL & HARDWARE SIGNAL PROPAGATION"
        />
      </div>

      {/* Complete 6-Domain Interactive Grid */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => {
          const isSelected = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              aria-pressed={isSelected}
              className={`glass-panel cursor-pointer rounded-2xl p-6 text-left transition ${
                isSelected
                  ? "border-yellow/70 shadow-[0_0_24px_rgba(254,204,27,0.16)]"
                  : "hover:border-cyan/50"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span style={{ color: cat.accent }}>{cat.code}</span>
                <span className="text-muted">{`${cat.items.length} TOOLS`}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {cat.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-muted">
                {cat.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-white/10 bg-[#070B18]/85 px-2.5 py-1 font-mono text-xs text-ink/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </section>
    </main>
  );
}
