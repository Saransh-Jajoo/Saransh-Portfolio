"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Download, Play } from "lucide-react";
import { brand } from "@/lib/data";
import { SignalRunModal } from "@/components/game/SignalRunModal";

const IMG_W = 1672;
const IMG_H = 877;
const IMG_ASPECT = IMG_W / IMG_H;

type LightingMood = "warm" | "cyber" | "focus";

type Hotspot = {
  id: string;
  label: string;
  tag: string;
  detail: string;
  cta: string;
  /** Percentage coords relative to the 1672x877 cleaned scene */
  x: number;
  y: number;
  w: number;
  h: number;
  accent: string;
  href?: string;
  action?: "lamp" | "signal-run";
  tooltipAlign?: "top" | "bottom" | "left";
};

const HOTSPOTS: Hotspot[] = [
  {
    id: "pendant-lamp",
    label: "STUDIO LAMP",
    tag: "AMBIENT LAB LIGHTING",
    detail: "Click to cycle studio lighting between Warm Lab, Cyber Neon, and Late-Night Focus.",
    cta: "CLICK TO TOGGLE MOOD",
    x: 58.6,
    y: 1.5,
    w: 12.8,
    h: 19.5,
    accent: "#FDE073",
    action: "lamp",
    tooltipAlign: "bottom",
  },
  {
    id: "cv-monitor",
    label: "COMPUTER VISION MONITOR",
    tag: "AWS SAGEMAKER // 5 CV MODELS",
    detail: "Multi-camera CCTV analytics serving live detection overlays at ~325 ms latency with >90% fewer GPU calls.",
    cta: "OPEN CV CASE STUDY →",
    x: 47.6,
    y: 37.8,
    w: 17.5,
    h: 21.5,
    accent: "#4ADE80",
    href: "/projects/computer-vision",
    tooltipAlign: "top",
  },
  {
    id: "esp32-bench",
    label: "ESP32 & SENSOR BENCH",
    tag: "ESP32 • BLYNK • THINGSPEAK",
    detail: "PunarJAL automated greywater treatment (pH/TDS/Turbidity, PACL dosing, electrocoagulation) & P10 RGB displays.",
    cta: "INSPECT HARDWARE SYSTEMS →",
    x: 20.0,
    y: 66.0,
    w: 23.0,
    h: 16.5,
    accent: "#FDE073",
    href: "/projects/punarjal",
    tooltipAlign: "top",
  },
  {
    id: "saransh-portrait",
    label: "SARANSH JAJOO",
    tag: "AI / ML ENGINEER • KOLHAPUR",
    detail: "B.Tech CSE undergraduate (8.55 CGPA) building production computer vision, ML/DL, and embedded IoT systems.",
    cta: "READ ABOUT & PHILOSOPHY →",
    x: 63.8,
    y: 18.0,
    w: 16.5,
    h: 36.5,
    accent: "#FDE073",
    href: "/about",
    tooltipAlign: "left",
  },
  {
    id: "laptop-workstation",
    label: "ENGINEERING WORKSTATION",
    tag: "INTERACTIVE SIGNAL RUN",
    detail: "Launch the interactive Signal Run circuit mini-game to explore AI/ML, Computer Vision, and Embedded nodes.",
    cta: "LAUNCH SIGNAL RUN →",
    x: 49.5,
    y: 60.5,
    w: 23.8,
    h: 23.5,
    accent: "#56D8FF",
    action: "signal-run",
    tooltipAlign: "top",
  },
  {
    id: "ai-sign",
    label: "AI NEON MODULE",
    tag: "6 TECHNICAL DOMAINS",
    detail: "Python, PyTorch, TensorFlow, XGBoost, YOLO, LLMs, RAG, FastAPI, AWS SageMaker, Docker, and ESP32.",
    cta: "EXPLORE SKILLS MATRIX →",
    x: 86.5,
    y: 10.5,
    w: 6.8,
    h: 11.5,
    accent: "#56D8FF",
    href: "/skills",
    tooltipAlign: "left",
  },
  {
    id: "cpu-plaque",
    label: "INDUSTRY EXPERIENCE",
    tag: "SAAKH & ITHINK LABS",
    detail: "Computer Vision / AI Intern at Saakh & IoT Intern at iThink Software Labs (sub-200 ms P10 RGB displays).",
    cta: "VIEW EXPERIENCE →",
    x: 93.0,
    y: 22.8,
    w: 5.5,
    h: 10.0,
    accent: "#FDE073",
    href: "/experience",
    tooltipAlign: "left",
  },
  {
    id: "nn-monitor",
    label: "NEURAL ENGINE DISPLAY",
    tag: "BATTERY RUL & AURA-CX",
    detail: "11.88-cycle MAE Battery RUL (LSTM+Attention / Transformer) & AURA-CX (>0.92 cosine Golden Profile matching).",
    cta: "OPEN BATTERY RUL CASE STUDY →",
    x: 81.2,
    y: 32.5,
    w: 18.6,
    h: 29.0,
    accent: "#56D8FF",
    href: "/projects/battery-rul",
    tooltipAlign: "left",
  },
  {
    id: "webcam-node",
    label: "VISION SENSOR CAM_01",
    tag: "FFMPEG → MEDIAMTX → SAGEMAKER",
    detail: "Edge-to-cloud 640p/15 FPS video ingestion with 0.75 s frame sampling and multi-model batching.",
    cta: "INSPECT VIDEO PIPELINE →",
    x: 91.5,
    y: 61.5,
    w: 7.2,
    h: 14.5,
    accent: "#FF5E5E",
    href: "/projects/computer-vision",
    tooltipAlign: "left",
  },
];

type CoverRect = { left: number; top: number; width: number; height: number };

function computeCoverRect(containerW: number, containerH: number): CoverRect {
  if (containerW <= 0 || containerH <= 0) {
    return { left: 0, top: 0, width: IMG_W, height: IMG_H };
  }
  const containerAspect = containerW / containerH;
  if (containerAspect > IMG_ASPECT) {
    // Wider than image: fit width, crop slightly top/bottom (keep top anchored nicely)
    const width = containerW;
    const height = containerW / IMG_ASPECT;
    const top = (containerH - height) * 0.45;
    return { left: 0, top, width, height };
  } else {
    // Taller than image: fit height, bias right so Saransh and right-hand monitors stay framed
    const height = containerH;
    const width = containerH * IMG_ASPECT;
    const bias = containerW < 768 ? 0.68 : 0.9;
    const left = (containerW - width) * bias;
    return { left, top: 0, width, height };
  }
}

function MicrochipIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#FDE073]"
    >
      <rect x="7" y="7" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
      <rect x="10" y="10" width="4" height="4" fill="currentColor" />
      <path
        d="M9 3V6M12 3V6M15 3V6M9 18V21M12 18V21M15 18V21M3 9H6M3 12H6M3 15H6M18 9H21M18 12H21M18 15H21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

function TargetFocusIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#FDE073]"
    >
      <circle cx="11.5" cy="12.5" r="7.5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="11.5" cy="12.5" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="11.5" cy="12.5" r="1.4" fill="currentColor" />
      <path
        d="M12.5 11.5L19.5 4.5M19.5 4.5H16M19.5 4.5V8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SignalBarsIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#FDE073]"
    >
      <rect x="3" y="15" width="3" height="6" rx="0.6" fill="currentColor" />
      <rect x="8" y="12" width="3" height="9" rx="0.6" fill="currentColor" />
      <rect x="13" y="8.5" width="3" height="12.5" rx="0.6" fill="currentColor" />
      <rect x="18" y="4.5" width="3" height="16.5" rx="0.6" fill="currentColor" />
    </svg>
  );
}

function GithubMarkIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInMarkIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19A1.38 1.38 0 1 0 7.15 6.43A1.38 1.38 0 0 0 7.15 9.19M18.04 17.34V13.4C18.04 11.29 16.91 10.31 15.41 10.31C14.19 10.31 13.65 10.98 13.35 11.45V10.17H10.97C11 10.84 10.97 17.34 10.97 17.34H13.35V13.33C13.35 13.11 13.37 12.9 13.43 12.74C13.6 12.31 13.99 11.87 14.65 11.87C15.5 11.87 15.84 12.52 15.84 13.47V17.34H18.04Z" />
    </svg>
  );
}

export function InteractiveReferenceHero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [cover, setCover] = useState<CoverRect | null>(null);
  const [hoveredSpot, setHoveredSpot] = useState<Hotspot | null>(null);
  const [lighting, setLighting] = useState<LightingMood>("warm");
  const [signalOpen, setSignalOpen] = useState(false);

  const lightingRef = useRef<LightingMood>(lighting);

  useEffect(() => {
    lightingRef.current = lighting;
  }, [lighting]);

  // Keep image, animated canvas, and hotspot hitboxes 100% locked together
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setCover(computeCoverRect(rect.width, rect.height));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Subtle live pixel-art animations synced directly to the 1672x877 artwork
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Half-res logical grid (836 x 438) matches the artwork's native pixel-art block size!
    const CW = 836;
    const CH = 438;
    canvas.width = CW;
    canvas.height = CH;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Neural network node positions (in 836x438 logical coords matching hero-scene-clean.png)
    const nnNodes = [
      // Layer 1 (left)
      { x: 742, y: 183 },
      { x: 742, y: 204 },
      // Layer 2
      { x: 767, y: 171 },
      { x: 767, y: 193 },
      { x: 767, y: 215 },
      // Layer 3
      { x: 793, y: 171 },
      { x: 793, y: 193 },
      { x: 793, y: 215 },
      // Layer 4 (right)
      { x: 817, y: 183 },
      { x: 817, y: 204 },
    ];
    const nnEdges: [number, number][] = [
      [0, 2], [0, 3], [0, 4],
      [1, 2], [1, 3], [1, 4],
      [2, 5], [2, 6], [3, 5], [3, 6], [3, 7], [4, 6], [4, 7],
      [5, 8], [5, 9], [6, 8], [6, 9], [7, 8], [7, 9],
    ];

    // City window twinkle coordinates inside the night skyline window
    const cityWindows = [
      [352, 134], [364, 148], [380, 122], [388, 156],
      [408, 138], [422, 118], [435, 144], [448, 130],
      [462, 152], [488, 136], [504, 124], [516, 148],
    ];

    // ESP32 breadboard LED coordinates
    const espLeds = [
      { x: 266, y: 330, c: "#4ADE80", rate: 3.4, phase: 0.0 },
      { x: 274, y: 338, c: "#FF5E5E", rate: 5.2, phase: 1.2 },
      { x: 282, y: 332, c: "#FDE073", rate: 4.1, phase: 2.3 },
      { x: 321, y: 334, c: "#56D8FF", rate: 2.8, phase: 0.7 },
      { x: 330, y: 330, c: "#4ADE80", rate: 6.0, phase: 1.9 },
    ];

    // Small ambient stars in the night window
    const stars = [
      { x: 356, y: 28, p: 0.3 },
      { x: 392, y: 46, p: 1.7 },
      { x: 432, y: 24, p: 2.8 },
      { x: 468, y: 42, p: 0.9 },
      { x: 492, y: 64, p: 3.5 },
    ];

    let raf = 0;
    let last = -1000;
    const interval = 1000 / 20;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden) return;
      if (now - last < interval) return;
      last = now;

      const t = reduced ? 0 : now * 0.001;
      const mood = lightingRef.current;

      ctx.clearRect(0, 0, CW, CH);
      ctx.imageSmoothingEnabled = false;

      // 1. Lighting mood overlay (pendant lamp cone & subtle ambient tint)
      const lampPulse = 0.85 + 0.15 * Math.sin(t * 2.1);
      if (mood === "warm") {
        const g = ctx.createRadialGradient(544, 72, 6, 544, 150, 175);
        g.addColorStop(0, `rgba(253, 224, 115, ${0.14 * lampPulse})`);
        g.addColorStop(0.5, `rgba(254, 196, 80, ${0.05 * lampPulse})`);
        g.addColorStop(1, "rgba(253, 224, 115, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(360, 0, 380, 350);
      } else if (mood === "cyber") {
        ctx.fillStyle = "rgba(38, 128, 255, 0.09)";
        ctx.fillRect(0, 0, CW, CH);
        const g = ctx.createRadialGradient(544, 72, 8, 544, 165, 200);
        g.addColorStop(0, `rgba(86, 216, 255, ${0.26 * lampPulse})`);
        g.addColorStop(0.55, `rgba(155, 124, 255, ${0.12 * lampPulse})`);
        g.addColorStop(1, "rgba(86, 216, 255, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(340, 0, 410, 380);
      } else {
        // Focus mode: dimmer studio ambiance so monitors & LEDs pop
        ctx.fillStyle = "rgba(4, 7, 18, 0.28)";
        ctx.fillRect(0, 0, CW, CH);
      }

      // 2. Twinkling 4-point big star & background window stars
      const starGlow = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.6));
      ctx.fillStyle = `rgba(210, 240, 255, ${0.35 * starGlow})`;
      ctx.fillRect(376, 30, 3, 18);
      ctx.fillRect(369, 38, 17, 3);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.6 * starGlow})`;
      ctx.fillRect(376, 37, 3, 5);

      for (const s of stars) {
        const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + s.p));
        ctx.fillStyle = `rgba(190, 235, 255, ${a})`;
        ctx.fillRect(s.x, s.y, 2, 2);
      }

      // Subtle skyline tower window shimmers
      cityWindows.forEach(([wx, wy], i) => {
        const on = Math.sin(t * 1.1 + i * 2.1) > 0.2;
        if (on) {
          ctx.fillStyle =
            i % 3 === 0
              ? "rgba(86, 216, 255, 0.42)"
              : "rgba(253, 224, 115, 0.45)";
          ctx.fillRect(wx, wy, 2, 3);
        }
      });

      // 3. Computer Vision Monitor live scanline & detection pulse
      const cvX = 408;
      const cvY = 172;
      const cvW = 128;
      const cvH = 78;
      const scanY = cvY + ((t * 28) % cvH);
      ctx.fillStyle = "rgba(74, 222, 128, 0.14)";
      ctx.fillRect(cvX, Math.round(scanY), cvW, 2);
      ctx.fillStyle = "rgba(86, 216, 255, 0.06)";
      ctx.fillRect(cvX, Math.round(scanY) - 4, cvW, 4);

      // Blinking green live feed indicator on CV monitor
      if (Math.sin(t * 4.5) > -0.1) {
        ctx.fillStyle = "#4ADE80";
        ctx.fillRect(cvX + 5, cvY + 5, 3, 3);
      }

      // Gentle highlight pulse around the 3 green pedestrian boxes
      const boxAlpha = 0.12 + 0.22 * (0.5 + 0.5 * Math.sin(t * 3.4));
      ctx.strokeStyle = `rgba(74, 222, 128, ${boxAlpha})`;
      ctx.lineWidth = 1;
      ctx.strokeRect(421.5, 206.5, 16, 36);
      ctx.strokeRect(451.5, 203.5, 18, 39);
      ctx.strokeRect(509.5, 203.5, 16, 39);

      // 4. ESP32 Breadboard blinking LEDs + jumper wire signal pulses
      for (const led of espLeds) {
        const pulse = 0.5 + 0.5 * Math.sin(t * led.rate + led.phase);
        if (pulse > 0.35) {
          ctx.fillStyle = led.c;
          ctx.fillRect(led.x, led.y, 3, 3);
          ctx.fillStyle = `${led.c}44`;
          ctx.fillRect(led.x - 2, led.y - 2, 7, 7);
        }
      }

      // Current pulses zipping along the arched orange jumper wires
      const wireArcs = [
        { x0: 170, y0: 344, cx: 192, cy: 280, x1: 218, y1: 332, speed: 0.55, off: 0 },
        { x0: 184, y0: 344, cx: 212, cy: 274, x1: 238, y1: 326, speed: 0.72, off: 0.45 },
      ];
      for (const arc of wireArcs) {
        const u = (t * arc.speed + arc.off) % 1;
        const inv = 1 - u;
        const px = inv * inv * arc.x0 + 2 * inv * u * arc.cx + u * u * arc.x1;
        const py = inv * inv * arc.y0 + 2 * inv * u * arc.cy + u * u * arc.y1;
        ctx.fillStyle = "rgba(255, 232, 130, 0.85)";
        ctx.fillRect(Math.round(px) - 1, Math.round(py) - 1, 3, 3);
      }

      // 5. Neural Network Monitor live inference packets + cursor + waveform shimmer
      nnEdges.forEach(([aIdx, bIdx], i) => {
        const a = nnNodes[aIdx];
        const b = nnNodes[bIdx];
        const u = (t * 0.65 + i * 0.13) % 1;
        const px = a.x + (b.x - a.x) * u;
        const py = a.y + (b.y - a.y) * u;
        ctx.fillStyle =
          i % 4 === 0
            ? "rgba(253, 224, 115, 0.9)"
            : "rgba(130, 240, 255, 0.92)";
        ctx.fillRect(Math.round(px) - 1, Math.round(py) - 1, 2, 2);
      });

      // Blinking code cursor on NN monitor top-left
      if (Math.sin(t * 5) > 0) {
        ctx.fillStyle = "#56D8FF";
        ctx.fillRect(720, 173, 3, 5);
      }

      // Subtle waveform sweep on NN monitor bottom panel
      const waveX = 749 + Math.round((t * 32) % 74);
      ctx.fillStyle = "rgba(86, 216, 255, 0.22)";
      ctx.fillRect(waveX, 227, 2, 26);

      // 6. AI Neon Sign & CPU Chip subtle pulse
      const neonA = 0.08 + 0.1 * (0.5 + 0.5 * Math.sin(t * 2.8));
      ctx.fillStyle = `rgba(86, 216, 255, ${neonA})`;
      ctx.fillRect(732, 54, 42, 36);

      const cpuA = 0.07 + 0.09 * (0.5 + 0.5 * Math.sin(t * 2.2 + 1.1));
      ctx.fillStyle = `rgba(253, 224, 115, ${cpuA})`;
      ctx.fillRect(786, 106, 30, 32);

      // 7. Webcam red REC indicator LED
      if (Math.sin(t * 3.8) > -0.15) {
        ctx.fillStyle = "#FF4D5A";
        ctx.fillRect(801, 286, 3, 3);
        ctx.fillStyle = "rgba(255, 77, 90, 0.35)";
        ctx.fillRect(799, 284, 7, 7);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  function handleHotspotClick(spot: Hotspot) {
    if (spot.action === "lamp") {
      setLighting((prev) =>
        prev === "warm" ? "cyber" : prev === "cyber" ? "focus" : "warm",
      );
      return;
    }
    if (spot.action === "signal-run") {
      setSignalOpen(true);
      return;
    }
    if (spot.href) {
      router.push(spot.href);
    }
  }

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Saransh Jajoo Engineering Portfolio Hero"
        className="relative flex min-h-[calc(100vh-60px)] w-full flex-col justify-between overflow-hidden bg-[#060A18] select-none"
      >
        {/* Pixel-locked Scene Stage: Background Image + Live Canvas + Interactive Hotspots */}
        <div
          className={cover ? "absolute" : "absolute inset-0"}
          style={
            cover
              ? {
                  left: `${cover.left}px`,
                  top: `${cover.top}px`,
                  width: `${cover.width}px`,
                  height: `${cover.height}px`,
                }
              : undefined
          }
        >
          {/* Cleaned Reference Pixel Art (NO SJ</> on laptop, NO baked-in UI) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={brand.contact.heroSceneSrc}
            alt="Neon pixel-art engineering workstation featuring Saransh Jajoo, computer vision monitor, neural network display, and ESP32 hardware bench"
            draggable={false}
            className={`pixelated pointer-events-none block h-full w-full ${
              cover ? "" : "object-cover object-[68%_45%] md:object-[90%_45%]"
            }`}
          />

          {/* Real-time Pixel-Art Animations Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pixelated pointer-events-none absolute inset-0 block h-full w-full"
          />

          {/* Subtle CRT Scanlines for cohesive pixel depth */}
          <div
            aria-hidden="true"
            className="crt-scanlines pointer-events-none absolute inset-0 opacity-20"
          />

          {/* Interactive Clickable & Hoverable Room Hotspots (Desktop/Tablet) */}
          <div className="hidden md:block">
            {HOTSPOTS.map((spot) => {
              const isHovered = hoveredSpot?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  aria-label={`${spot.label} — ${spot.cta}`}
                  onMouseEnter={() => setHoveredSpot(spot)}
                  onMouseLeave={() =>
                    setHoveredSpot((cur) => (cur?.id === spot.id ? null : cur))
                  }
                  onFocus={() => setHoveredSpot(spot)}
                  onBlur={() =>
                    setHoveredSpot((cur) => (cur?.id === spot.id ? null : cur))
                  }
                  onClick={() => handleHotspotClick(spot)}
                  className="group absolute z-20 cursor-pointer rounded-md border border-transparent bg-transparent transition-all duration-150 focus:outline-none"
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y}%`,
                    width: `${spot.w}%`,
                    height: `${spot.h}%`,
                    borderColor: isHovered ? `${spot.accent}B3` : "transparent",
                    boxShadow: isHovered
                      ? `0 0 22px ${spot.accent}45, inset 0 0 14px ${spot.accent}22`
                      : "none",
                  }}
                >
                  {/* Pixel Corner Reticles shown only on hover/focus */}
                  {isHovered ? (
                    <>
                      <span
                        className="pointer-events-none absolute -top-0.5 -left-0.5 h-2.5 w-2.5 border-t-2 border-l-2"
                        style={{ borderColor: spot.accent }}
                      />
                      <span
                        className="pointer-events-none absolute -top-0.5 -right-0.5 h-2.5 w-2.5 border-t-2 border-r-2"
                        style={{ borderColor: spot.accent }}
                      />
                      <span
                        className="pointer-events-none absolute -bottom-0.5 -left-0.5 h-2.5 w-2.5 border-b-2 border-l-2"
                        style={{ borderColor: spot.accent }}
                      />
                      <span
                        className="pointer-events-none absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 border-b-2 border-r-2"
                        style={{ borderColor: spot.accent }}
                      />

                      {/* Floating Engineering Readout Tooltip */}
                      <div
                        className={`pointer-events-none absolute z-30 w-64 rounded-lg border bg-[#070C1D]/94 p-3 text-left shadow-[0_14px_38px_rgba(0,0,0,0.75)] backdrop-blur-xl ${
                          spot.tooltipAlign === "left"
                            ? "top-1/2 right-[calc(100%+12px)] -translate-y-1/2"
                            : spot.tooltipAlign === "bottom"
                              ? "top-[calc(100%+10px)] left-1/2 -translate-x-1/2"
                              : "bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2"
                        }`}
                        style={{ borderColor: `${spot.accent}70` }}
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                          <span style={{ color: spot.accent }}>{spot.label}</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                        </div>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#8E9BB8]">
                          {spot.tag}
                        </p>
                        <p className="mt-1.5 font-sans text-[11px] leading-relaxed text-[#E6ECF8]/90">
                          {spot.detail}
                        </p>
                        <p
                          className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                          style={{ color: spot.accent }}
                        >
                          {spot.action === "lamp"
                            ? `MODE: ${lighting.toUpperCase()} · ${spot.cta}`
                            : spot.cta}
                        </p>
                      </div>
                    </>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile-only subtle readability scrim (desktop stays 100% crisp like reference) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#060A18]/88 via-[#060A18]/52 to-transparent md:hidden"
        />

        {/* Subtle Left Hero Content — Exact Reference Placement, Typography & Buttons */}
        <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-[1680px] flex-1 items-center px-5 pt-10 pb-6 sm:px-8 lg:px-14">
          <div className="pointer-events-none max-w-[650px] -mt-10 sm:-mt-14 lg:-mt-20">
            {/* Cyan Disciplines Tagline */}
            <p className="font-mono text-[clamp(0.68rem,0.88vw,0.82rem)] font-medium tracking-[0.14em] text-[#56D8FF] drop-shadow-[0_0_12px_rgba(86,216,255,0.3)]">
              {brand.disciplinesTag}
            </p>

            {/* Bold Single-Line Pixel Name + Blinking Underscore */}
            <h1 className="pixel-title mt-2 text-[clamp(1.85rem,3.3vw,3.45rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] sm:whitespace-nowrap">
              SARANSH JAJOO
              <span className="animate-cursor text-white">_</span>
            </h1>

            {/* Golden-Yellow Engineering Headline */}
            <p className="mt-2.5 font-mono text-[clamp(0.95rem,1.36vw,1.35rem)] font-medium tracking-[0.005em] text-[#FDE073] drop-shadow-[0_2px_14px_rgba(253,224,115,0.28)]">
              {brand.headline}
            </p>

            {/* 3-Line Engineering Summary */}
            <p className="mt-3.5 max-w-[470px] font-mono text-[clamp(0.76rem,0.96vw,0.92rem)] leading-[1.72] text-[#E8EEF9]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              {brand.intro}
            </p>

            {/* Action Buttons: Explore, Final Resume PDF, GitHub & LinkedIn */}
            <div className="pointer-events-auto mt-6 flex max-w-[680px] flex-wrap items-center gap-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-[6px] border border-[#FDE073] bg-[#FDE073] px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#080C18] shadow-[0_0_24px_rgba(253,224,115,0.28)] transition hover:-translate-y-0.5 hover:bg-[#FFE996] hover:shadow-[0_0_32px_rgba(253,224,115,0.5)] lg:px-4 lg:text-[11.5px]"
              >
                <Play size={11} fill="currentColor" strokeWidth={2} />
                <span>EXPLORE MY WORK</span>
              </Link>

              <a
                href={brand.contact.resumePdf}
                download="Saransh_Jajoo_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#8BA3CC]/50 bg-[#0A1022]/76 px-3.5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#F2F6FF] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#56D8FF] hover:bg-[#0F1B38]/88 hover:text-[#56D8FF] lg:px-3.5 lg:text-[11.5px]"
              >
                <Download size={13} strokeWidth={2} />
                <span>DOWNLOAD RESUME</span>
              </a>

              <a
                href={brand.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#8BA3CC]/50 bg-[#0A1022]/76 px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#F2F6FF] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#56D8FF] hover:bg-[#0F1B38]/88 hover:text-[#56D8FF] lg:px-3.5 lg:text-[11.5px]"
              >
                <GithubMarkIcon />
                <span>GITHUB</span>
              </a>

              <a
                href={brand.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#8BA3CC]/50 bg-[#0A1022]/76 px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#F2F6FF] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#56D8FF] hover:bg-[#0F1B38]/88 hover:text-[#56D8FF] lg:px-3.5 lg:text-[11.5px]"
              >
                <LinkedInMarkIcon />
                <span>LINKEDIN</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Translucent Telemetry Status Bar — Exact Reference Style + Interactive */}
        <div className="relative z-30 mx-auto w-full max-w-[1680px] px-4 pb-4 sm:px-7 sm:pb-6 lg:px-10">
          <div className="grid divide-y divide-[#7A94C2]/25 overflow-hidden rounded-[10px] border border-[#7A94C2]/42 bg-[#080E20]/78 shadow-[0_14px_44px_rgba(0,0,0,0.6)] backdrop-blur-md md:grid-cols-[1.08fr_1.45fr_0.75fr] md:divide-x md:divide-y-0">
            {/* Column 1: DISCIPLINES */}
            <Link
              href="/skills"
              className="group flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-white/[0.04] lg:gap-4 lg:px-7 lg:py-4"
            >
              <MicrochipIcon />
              <div className="min-w-0 font-mono">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8E9BB8] transition group-hover:text-[#56D8FF]">
                  DISCIPLINES
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-[0.05em] text-[#F1F5FF] lg:text-[12.5px] xl:text-[13px]">
                  {brand.statusFooter.disciplines}
                </p>
              </div>
            </Link>

            {/* Column 2: CURRENT FOCUS */}
            <Link
              href="/projects/computer-vision"
              className="group flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-white/[0.04] lg:gap-4 lg:px-7 lg:py-4"
            >
              <TargetFocusIcon />
              <div className="min-w-0 font-mono">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8E9BB8] transition group-hover:text-[#FDE073]">
                  CURRENT FOCUS
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-[0.04em] text-[#F1F5FF] lg:text-[12.5px] xl:text-[13px]">
                  {brand.statusFooter.focus}
                </p>
              </div>
            </Link>

            {/* Column 3: STATUS (Click launches interactive Signal Run mini-game) */}
            <button
              type="button"
              onClick={() => setSignalOpen(true)}
              title="Click to launch interactive Signal Run mini-game"
              className="group flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left transition hover:bg-white/[0.04] lg:gap-4 lg:px-7 lg:py-4"
            >
              <div className="flex min-w-0 items-center gap-3.5 lg:gap-4">
                <SignalBarsIcon />
                <div className="min-w-0 font-mono">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8E9BB8] transition group-hover:text-[#4ADE80]">
                    STATUS
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-[#4ADE80] lg:text-[12.5px] xl:text-[13px]">
                    <span>{brand.statusFooter.status}</span>
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4ADE80] shadow-[0_0_10px_#4ADE80]" />
                    </span>
                  </p>
                </div>
              </div>

              <span className="rounded border border-[#56D8FF]/30 bg-[#0D1A36]/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#56D8FF] transition group-hover:border-[#56D8FF]/70 group-hover:bg-[#10254B] sm:opacity-80 sm:group-hover:opacity-100">
                SIGNAL RUN →
              </span>
            </button>
          </div>
        </div>
      </section>

      <SignalRunModal open={signalOpen} onClose={() => setSignalOpen(false)} />
    </>
  );
}
