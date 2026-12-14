"use client";

import { useEffect, useRef, useState } from "react";

type Hotspot = {
  id: string;
  label: string;
  tag: string;
  detail: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
};

const HOTSPOTS: Hotspot[] = [
  {
    id: "cv-monitor",
    label: "COMPUTER VISION MONITOR",
    tag: "YOLO + NORFAIR // WEBRTC",
    detail: "Real-time object detection, bounding boxes, and multi-object trajectory tracking.",
    x: 0.04,
    y: 0.24,
    w: 0.28,
    h: 0.28,
    color: "#56D8FF",
  },
  {
    id: "esp32-bench",
    label: "ESP32 & SENSOR BENCH",
    tag: "ESP32 • I2C • PWM • MQTT",
    detail: "Connected microcontroller board with environmental sensors and P10 RGB LED bus.",
    x: 0.04,
    y: 0.62,
    w: 0.3,
    h: 0.26,
    color: "#34D399",
  },
  {
    id: "portrait-station",
    label: "SARANSH.EXE // WORKSTATION",
    tag: "FULL-STACK AI & IOT",
    detail: "Pixel engineer at the lab desk — AI, vision, and embedded systems.",
    x: 0.34,
    y: 0.18,
    w: 0.34,
    h: 0.72,
    color: "#FECC1B",
  },
  {
    id: "nn-monitor",
    label: "NEURAL ENGINE DISPLAY",
    tag: "PYTORCH • GEMINI • PINECONE",
    detail: "Multi-layer inference graph & vector similarity retrieval pipeline.",
    x: 0.68,
    y: 0.34,
    w: 0.28,
    h: 0.28,
    color: "#9B7CFF",
  },
];

const C = {
  hair: "#120E18",
  hairHi: "#3D2E52",
  skin: "#D4956A",
  skinMid: "#B87852",
  skinShadow: "#8E5738",
  skinHi: "#F0B888",
  brow: "#2A1810",
  eye: "#120C0A",
  sclera: "#EDE4DC",
  beard: "#3F2818",
  beardHi: "#5A3824",
  lip: "#7A4038",
  teeth: "#F2EBE4",
  hoodie: "#152038",
  hoodieMid: "#1C2A4C",
  hoodieHi: "#243562",
  rimWarm: "#FECC1B",
  rimCyan: "#56D8FF",
} as const;

/** Hand-drawn pixel bust — not a photo filter. */
function drawEngineer(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  blink: number,
) {
  const o = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(ox + x), Math.round(oy + y), w, h);
  };

  o(22, 2, 36, 6, C.hair);
  o(18, 6, 44, 8, C.hair);
  o(14, 12, 52, 10, C.hair);
  o(12, 20, 56, 14, C.hair);
  o(10, 32, 10, 24, C.hair);
  o(62, 32, 10, 22, C.hair);
  o(16, 16, 8, 12, C.hairHi);
  o(56, 18, 8, 10, C.hairHi);
  o(28, 4, 24, 4, C.hairHi);

  o(22, 24, 36, 34, C.skin);
  o(24, 54, 32, 10, C.skinMid);
  o(26, 26, 10, 14, C.skinHi);
  o(50, 28, 8, 12, C.skinShadow);
  o(38, 48, 6, 8, C.skinShadow);

  o(18, 38, 4, 10, C.skinMid);
  o(58, 38, 4, 10, C.skinMid);

  o(28, 34, 11, 3, C.brow);
  o(43, 34, 11, 3, C.brow);

  if (blink > 0.55) {
    o(29, 40, 10, 2, C.brow);
    o(44, 40, 10, 2, C.brow);
  } else {
    o(29, 38, 10, 7, C.sclera);
    o(44, 38, 10, 7, C.sclera);
    o(32, 41, 4, 4, C.eye);
    o(47, 41, 4, 4, C.eye);
    o(33, 40, 2, 2, C.sclera);
    o(48, 40, 2, 2, C.sclera);
  }

  o(38, 42, 4, 8, C.skinShadow);
  o(34, 46, 3, 4, C.skinHi);

  o(28, 50, 24, 4, C.beard);
  o(26, 54, 28, 6, C.beard);
  o(28, 58, 24, 5, C.beardHi);
  o(30, 60, 20, 3, C.beard);

  o(32, 52, 16, 2, C.lip);
  o(34, 51, 12, 2, C.teeth);

  o(8, 64, 64, 28, C.hoodie);
  o(12, 68, 56, 18, C.hoodieMid);
  o(10, 88, 60, 4, C.hair);
  o(20, 66, 40, 5, C.hoodieHi);
  o(36, 64, 8, 8, C.hoodie);
  o(34, 66, 12, 5, C.hoodieMid);

  o(22, 26, 2, 30, C.rimWarm);
  o(20, 28, 2, 10, C.rimWarm);
  o(56, 28, 2, 28, C.rimCyan);
  o(58, 32, 2, 14, C.rimCyan);
}

export function PixelWorkspaceHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const [activeSpot, setActiveSpot] = useState<Hotspot | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const GW = 320;
    const GH = 210;
    canvas.width = GW;
    canvas.height = GH;

    let raf = 0;
    let last = -1000;
    let paintedOnce = false;
    const interval = 1000 / 15;

    const pxRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      color: string,
    ) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (paintedOnce && document.hidden) return;
      if (paintedOnce && now - last < interval) return;
      last = now;
      paintedOnce = true;

      const t = now * 0.001;
      const mx = (pointerRef.current.x - 0.5) * 6;
      const my = (pointerRef.current.y - 0.5) * 4;

      ctx.imageSmoothingEnabled = false;

      pxRect(0, 0, GW, GH, "#0B1022");
      for (let wy = 8; wy < 155; wy += 14) {
        pxRect(0, wy, GW, 1, "#111933");
        for (let wx = wy % 28 === 0 ? 12 : 0; wx < GW; wx += 28) {
          pxRect(wx, wy, 1, 14, "#0E162D");
        }
      }

      const winX = 206;
      const winY = 12;
      const winW = 104;
      const winH = 98;
      pxRect(winX - 3, winY - 3, winW + 6, winH + 6, "#1C2747");
      pxRect(winX, winY, winW, winH, "#060B1A");
      pxRect(winX, winY + 20, winW, 24, "#09122A");
      pxRect(winX, winY + 44, winW, 26, "#101E42");
      pxRect(winX, winY + 70, winW, 28, "#1A2B5C");

      const starCoords = [
        [214, 18],
        [228, 25],
        [246, 16],
        [265, 22],
        [282, 19],
        [298, 28],
        [220, 36],
        [274, 34],
      ];
      starCoords.forEach(([sx, sy], i) => {
        if (Math.sin(t * 2 + i * 1.4) > -0.2) {
          pxRect(
            sx - mx * 0.3,
            sy - my * 0.2,
            2,
            2,
            i % 2 === 0 ? "#FFFFFF" : "#56D8FF",
          );
        }
      });

      const buildings = [
        { x: 208, w: 14, h: 46, c: "#0D1630" },
        { x: 220, w: 16, h: 62, c: "#132042", spire: true },
        { x: 235, w: 14, h: 52, c: "#0F1A38" },
        { x: 248, w: 18, h: 70, c: "#16264E", spire: true },
        { x: 264, w: 15, h: 48, c: "#111D3D" },
        { x: 277, w: 17, h: 58, c: "#16264E" },
        { x: 292, w: 16, h: 44, c: "#0E1834" },
      ];
      buildings.forEach((b, bi) => {
        const by = winY + winH - b.h;
        pxRect(b.x, by, b.w, b.h, b.c);
        if (b.spire) {
          pxRect(b.x + Math.floor(b.w / 2), by - 8, 2, 8, "#243B70");
          if (Math.sin(t * 4 + bi) > 0) {
            pxRect(b.x + Math.floor(b.w / 2), by - 10, 2, 2, "#FF3B3B");
          }
        }
        for (let wy = by + 4; wy < winY + winH - 4; wy += 5) {
          for (let wx = b.x + 3; wx < b.x + b.w - 3; wx += 4) {
            if (Math.sin(wx * 1.7 + wy * 0.9 + Math.floor(t * 1.2)) > -0.1) {
              pxRect(
                wx,
                wy,
                2,
                3,
                (wx + wy) % 3 === 0 ? "#FECC1B" : "#56D8FF",
              );
            }
          }
        }
      });
      pxRect(winX + Math.floor(winW / 2), winY, 2, winH, "#1C2747");
      pxRect(winX, winY + 52, winW, 2, "#1C2747");

      pxRect(14, 24, 176, 4, "#25335A");
      pxRect(14, 28, 176, 2, "#131B33");
      pxRect(22, 8, 26, 16, "#172242");
      pxRect(23, 9, 24, 14, "#0B1124");
      ctx.fillStyle = "#56D8FF";
      ctx.font = "bold 9px monospace";
      ctx.fillText("AI", 28, 19);

      pxRect(56, 10, 20, 14, "#1C2A4E");
      pxRect(60, 13, 12, 8, "#FECC1B");
      pxRect(86, 11, 6, 13, "#4285FF");
      pxRect(93, 9, 7, 15, "#9B7CFF");
      pxRect(101, 12, 6, 12, "#FF5E5E");
      pxRect(108, 10, 7, 14, "#FECC1B");
      pxRect(162, 16, 12, 8, "#C87D55");
      pxRect(160, 10, 16, 6, "#22C55E");
      pxRect(163, 7, 10, 4, "#4ADE80");

      const lampX = 148;
      pxRect(lampX, 0, 2, 18, "#475569");
      pxRect(lampX - 12, 18, 26, 5, "#334155");
      pxRect(lampX - 9, 23, 20, 3, "#FECC1B");
      ctx.fillStyle = "rgba(254, 204, 27, 0.055)";
      ctx.beginPath();
      ctx.moveTo(lampX - 8, 26);
      ctx.lineTo(lampX + 10, 26);
      ctx.lineTo(lampX + 75, 165);
      ctx.lineTo(lampX - 75, 165);
      ctx.closePath();
      ctx.fill();

      const cvX = 14;
      const cvY = 52;
      const cvW = 86;
      const cvH = 56;
      pxRect(cvX - 3, cvY - 3, cvW + 6, cvH + 6, "#25355F");
      pxRect(cvX, cvY, cvW, cvH, "#071022");
      pxRect(cvX + 36, cvY + cvH + 3, 14, 10, "#1B2644");
      pxRect(cvX + 26, cvY + cvH + 13, 34, 3, "#25355F");
      pxRect(cvX + 4, cvY + 32, cvW - 8, 18, "#0E1C36");

      const car1X = cvX + 8 + (Math.floor(t * 14) % 52);
      pxRect(car1X, cvY + 34, 14, 7, "#4285FF");
      ctx.strokeStyle = "#56D8FF";
      ctx.lineWidth = 1;
      ctx.strokeRect(car1X - 2, cvY + 32, 18, 11);
      pxRect(car1X - 2, cvY + 28, 16, 4, "#56D8FF");

      const car2X = cvX + 56 - (Math.floor(t * 10) % 44);
      pxRect(car2X, cvY + 20, 10, 8, "#34D399");
      ctx.strokeRect(car2X - 1, cvY + 19, 12, 10);
      pxRect(car2X - 1, cvY + 15, 12, 3, "#FECC1B");

      ctx.fillStyle = "#56D8FF";
      ctx.font = "6px monospace";
      ctx.fillText("YOLO // CAM_01", cvX + 4, cvY + 9);

      const nnX = 216;
      const nnY = 76;
      const nnW = 86;
      const nnH = 54;
      pxRect(nnX - 3, nnY - 3, nnW + 6, nnH + 6, "#25355F");
      pxRect(nnX, nnY, nnW, nnH, "#080E24");
      pxRect(nnX + 36, nnY + nnH + 3, 14, 10, "#1B2644");
      pxRect(nnX + 26, nnY + nnH + 13, 34, 3, "#25355F");

      const nnLayers = [
        [
          [nnX + 14, nnY + 16],
          [nnX + 14, nnY + 28],
          [nnX + 14, nnY + 40],
        ],
        [
          [nnX + 42, nnY + 12],
          [nnX + 42, nnY + 24],
          [nnX + 42, nnY + 36],
          [nnX + 42, nnY + 46],
        ],
        [
          [nnX + 70, nnY + 20],
          [nnX + 70, nnY + 36],
        ],
      ];
      ctx.strokeStyle = "rgba(155, 124, 255, 0.55)";
      for (let l = 0; l < nnLayers.length - 1; l++) {
        for (const a of nnLayers[l]) {
          for (const b of nnLayers[l + 1]) {
            ctx.beginPath();
            ctx.moveTo(a[0], a[1]);
            ctx.lineTo(b[0], b[1]);
            ctx.stroke();
          }
        }
      }
      nnLayers.flat().forEach(([nx, ny], idx) => {
        pxRect(nx - 2, ny - 2, 5, 5, Math.sin(t * 4 + idx) > 0 ? "#FECC1B" : "#56D8FF");
      });

      const pX = Math.round(98 + mx * 0.4);
      const pY = Math.round(22 + my * 0.3);
      pxRect(pX + 16, pY + 46, 80, 78, "#141D38");
      pxRect(pX + 20, pY + 50, 72, 70, "#0E152B");
      pxRect(pX + 14, pY + 80, 84, 52, "#162240");
      pxRect(pX + 22, pY + 74, 68, 12, "#1D2C52");
      drawEngineer(ctx, pX + 12, pY + 4, Math.sin(t * 0.35) > 0.92 ? 1 : 0);

      const deskY = 152;
      pxRect(0, deskY, GW, 6, "#2A3964");
      pxRect(0, deskY + 6, GW, GH - deskY - 6, "#121A33");
      pxRect(0, deskY, GW, 1, "#56D8FF");

      const lapX = 122;
      const lapY = 118;
      const lapW = 68;
      const lapH = 36;
      pxRect(lapX - 1, lapY - 1, lapW + 2, lapH + 2, "#56D8FF");
      pxRect(lapX, lapY, lapW, lapH, "#1D2849");
      pxRect(lapX + 3, lapY + 3, lapW - 6, lapH - 6, "#0A1020");
      pxRect(lapX - 6, deskY - 2, lapW + 12, 4, "#334475");
      // Terminal screen — no SJ branding
      ctx.fillStyle = "#34D399";
      ctx.font = "6px monospace";
      ctx.fillText(">_ build", lapX + 10, lapY + 15);
      ctx.fillStyle = "#56D8FF";
      ctx.fillText("deploy()", lapX + 10, lapY + 25);

      const pcbX = 16;
      const pcbY = 132;
      pxRect(pcbX, pcbY, 78, 24, "#0F5132");
      pxRect(pcbX + 2, pcbY + 2, 74, 20, "#146C43");
      pxRect(pcbX + 8, pcbY + 5, 24, 14, "#1E293B");
      pxRect(pcbX + 11, pcbY + 7, 14, 10, "#94A3B8");
      for (let gx = pcbX + 6; gx < pcbX + 68; gx += 4) {
        pxRect(gx, pcbY + 2, 2, 2, "#FECC1B");
        pxRect(gx, pcbY + 20, 2, 2, "#FECC1B");
      }
      pxRect(pcbX + 42, pcbY + 8, 4, 4, Math.sin(t * 6) > 0 ? "#4ADE80" : "#166534");
      pxRect(pcbX + 52, pcbY + 8, 4, 4, Math.cos(t * 5) > 0 ? "#FF3B3B" : "#7F1D1D");
      pxRect(pcbX + 62, pcbY + 8, 4, 4, "#56D8FF");

      for (let tx = 20; tx < 300; tx += 18) {
        const pulse = (Math.floor(t * 8) + tx) % 36 < 12;
        pxRect(tx, deskY + 18, 10, 1, pulse ? "#56D8FF" : "rgba(86, 216, 255, 0.2)");
      }

      ctx.fillStyle = "rgba(86, 216, 255, 0.55)";
      ctx.font = "7px monospace";
      ctx.fillText("+", 8, 44);
      ctx.fillText("+", 196, 44);
      ctx.fillText("+", 308, 142);
    };

    draw(performance.now());
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  function handlePointerMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / Math.max(1, rect.width);
    const y = (e.clientY - rect.top) / Math.max(1, rect.height);
    pointerRef.current = { x, y };

    const hit =
      HOTSPOTS.find(
        (h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h,
      ) ?? null;
    setActiveSpot(hit);
  }

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setActiveSpot(null)}
      className="glass-panel relative overflow-hidden rounded-xl border border-cyan/30 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[#070B18]/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="text-ink">WORKSTATION // SARANSH.EXE</span>
        </div>
        <span className="text-cyan">
          {activeSpot ? activeSpot.tag : "HOVER SUBSYSTEMS TO INSPECT"}
        </span>
      </div>

      <div className="relative aspect-[320/210] w-full bg-[#070B18]">
        <canvas
          ref={canvasRef}
          aria-label="Interactive pixel-art workstation — AI, computer vision, and embedded systems"
          role="img"
          className="pixelated block h-full w-full"
        />

        {activeSpot ? (
          <div
            className="pointer-events-none absolute rounded border transition-all duration-150"
            style={{
              left: `${activeSpot.x * 100}%`,
              top: `${activeSpot.y * 100}%`,
              width: `${activeSpot.w * 100}%`,
              height: `${activeSpot.h * 100}%`,
              borderColor: activeSpot.color,
              boxShadow: `0 0 20px ${activeSpot.color}40, inset 0 0 12px ${activeSpot.color}25`,
            }}
          />
        ) : null}

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/15 bg-[#070B18]/85 px-3.5 py-2 backdrop-blur-md">
          {activeSpot ? (
            <div>
              <p
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: activeSpot.color }}
              >
                {activeSpot.label} · {activeSpot.tag}
              </p>
              <p className="mt-0.5 text-xs text-ink/90">{activeSpot.detail}</p>
            </div>
          ) : (
            <div className="flex w-full flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span className="text-cyan">▪ CV MONITOR: ACTIVE</span>
              <span className="text-yellow">▪ ENGINEER: ONLINE</span>
              <span className="text-emerald-400">▪ ESP32 BUS: ONLINE</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
