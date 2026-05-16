"use client";

import {
  motion,
  useAnimation,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, memo, useMemo } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";

// ← same pattern as Header.tsx
import { useDarkMode } from "@/contexts/dark-mode-context";

import { HoleBackground } from "@/components/ui/hole-background";
import GalaxyCanvas from "@/components/galaxy-canvas";

import productsId from "@/data/products/id.json";
import productsEn from "@/data/products/en.json";
import productsZh from "@/data/products/zh.json";
import { InteractiveRobotSpline } from "@/components/interactive-3d-robot";


/* ═══════════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════════ */
interface Product {
  id: string | number;
  name: string;
  image: string;
  price?: string;
  score?: number;
}
interface ContainerSize {
  width: number;
  height: number;
}

/* ═══════════════════════════════════════════════════════════════════
   DESIGN TOKENS  — dark / light
═══════════════════════════════════════════════════════════════════ */
const tk = {
  dark: {
    sectionBg:
      "bg-[radial-gradient(ellipse_90%_70%_at_60%_25%,#0d0b2e_0%,#060418_40%,#020108_100%)]",
    text: "text-white",
    textMuted: "text-white/50",
    badge: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
    badgeDot: "bg-indigo-400",
    statLabel: "text-white/40",
    panelBg: "bg-slate-900/60 backdrop-blur-md", // mirrors Header scrolled dark
    panelBorder: "border-slate-700/50",
    panelShadow:
      "0 32px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
    gridLine:
      "linear-gradient(90deg,transparent,rgba(255,255,255,0.05),transparent)",
    gridLineV:
      "linear-gradient(180deg,transparent,rgba(255,255,255,0.05),transparent)",
    scanLine: "via-indigo-400/60",
    corner: "border-indigo-400/40",
    dataText: "text-indigo-400/40",
    statusText: "text-white/30",
    statusDot: "bg-green-400",
    ringOuter: "rgba(99,102,241,0.12)",
    ringInner: "rgba(168,85,247,0.14)",
    centerDot: "bg-indigo-400/60 shadow-indigo-400/40",
    bgCard: "border-white/10 bg-white/5",
    spotCard: "border-white/20 bg-white/8",
    spotRing1: "border-indigo-400/60",
    spotRing2: "border-purple-400/40",
    metaCard: "bg-white/8 border-white/12",
    metaText: "text-white/90",
    metaPrice: "text-indigo-300",
    metaStar: "text-amber-300",
    metaDot: "bg-indigo-400",
    metaDiv: "bg-white/20",
    vignette: "from-black/35",
    ctaSecondary:
      "border-white/15 bg-white/5 text-white/80 hover:border-white/30 hover:bg-white/10 hover:text-white",
    holeStroke: "#4338ca",
    holeParticle: [139, 120, 255] as [number, number, number],
    holeOpacity: "opacity-65",
  },
  light: {
    sectionBg:
      "bg-[radial-gradient(ellipse_80%_60%_at_60%_30%,#ede9fe_0%,#f5f3ff_50%,#faf9ff_100%)]",
    text: "text-slate-900",
    textMuted: "text-slate-500",
    badge: "border-indigo-400/40 bg-indigo-100/70 text-indigo-600",
    badgeDot: "bg-indigo-500",
    statLabel: "text-slate-400",
    panelBg: "bg-white/10 backdrop-blur-md",
    panelBorder: "border-white/30",
    panelShadow:
      "0 32px 80px rgba(99,102,241,0.12), 0 4px 24px rgba(99,102,241,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
    gridLine:
      "linear-gradient(90deg,transparent,rgba(99,102,241,0.08),transparent)",
    gridLineV:
      "linear-gradient(180deg,transparent,rgba(99,102,241,0.08),transparent)",
    scanLine: "via-indigo-500/50",
    corner: "border-indigo-400/50",
    dataText: "text-indigo-400/60",
    statusText: "text-slate-400",
    statusDot: "bg-emerald-500",
    ringOuter: "rgba(99,102,241,0.12)",
    ringInner: "rgba(168,85,247,0.12)",
    centerDot: "bg-indigo-500/70 shadow-indigo-500/40",
    bgCard: "border-indigo-200/40 bg-white/40",
    spotCard: "border-indigo-200/60 bg-white/70",
    spotRing1: "border-indigo-500/50",
    spotRing2: "border-purple-500/30",
    metaCard: "bg-white/90 border-indigo-200/60",
    metaText: "text-slate-800",
    metaPrice: "text-indigo-500",
    metaStar: "text-amber-500",
    metaDot: "bg-indigo-500",
    metaDiv: "bg-slate-200",
    vignette: "from-white/30",
    ctaSecondary:
      "border-slate-300 bg-white/70 text-slate-700 hover:border-indigo-400 hover:bg-white hover:text-slate-900",
    holeStroke: "#818cf8",
    holeParticle: [99, 102, 241] as [number, number, number],
    holeOpacity: "opacity-50",
  },
} as const;

/* ═══════════════════════════════════════════════════════════════════
   UTILS
═══════════════════════════════════════════════════════════════════ */
function getEdgePoint(
  s: ContainerSize,
  edge: "top" | "bottom" | "left" | "right",
) {
  const m = 100;
  switch (edge) {
    case "top":
      return { x: Math.random() * s.width, y: -m };
    case "bottom":
      return { x: Math.random() * s.width, y: s.height + m };
    case "left":
      return { x: -m, y: Math.random() * s.height };
    case "right":
      return { x: s.width + m, y: Math.random() * s.height };
  }
}

function useMouseMagnet(ref: React.RefObject<HTMLDivElement>) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 22 });
  const sy = useSpring(my, { stiffness: 55, damping: 22 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left - r.width / 2) * 0.04);
      my.set((e.clientY - r.top - r.height / 2) * 0.04);
    };
    const reset = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);
  return { sx, sy };
}

/* ═══════════════════════════════════════════════════════════════════
   SCAN LINE
═══════════════════════════════════════════════════════════════════ */
function ScanLine({ t }: { t: typeof tk.dark }) {
  return (
    <motion.div
      className="absolute inset-x-0 pointer-events-none z-10 h-px"
      animate={{ top: ["0%", "100%"] }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "linear",
        repeatDelay: 2,
      }}
    >
      <div
        className={cn(
          "w-full h-full bg-gradient-to-r from-transparent to-transparent",
          t.scanLine,
        )}
      />
      <div className="w-full h-4 -mt-px bg-gradient-to-b from-indigo-400/8 to-transparent" />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   WARP PARTICLES — streaking light lines for galaxy warp feel
═══════════════════════════════════════════════════════════════════ */
const WARP_COUNT = 8;
function WarpParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: WARP_COUNT }, (_, i) => ({
        id: i,
        top: `${10 + (i * 13) % 80}%`,
        left: `-${10 + (i * 7) % 20}%`,
        width: `${80 + (i * 23) % 100}px`,
        duration: 2 + (i % 3),
        delay: (i % 4) * 1.5,
        opacity: 0.2 + (i % 3) * 0.1,
        color:
          i % 3 === 0
            ? "from-indigo-400 via-indigo-300"
            : i % 3 === 1
              ? "from-purple-400 via-violet-300"
              : "from-blue-400 via-cyan-300",
      })),
    [],
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={cn(
            "absolute h-px bg-gradient-to-r to-transparent rounded-full",
            p.color,
          )}
          style={{
            top: p.top,
            left: p.left,
            width: p.width,
            opacity: p.opacity,
          }}
          animate={{ x: ["0%", "130vw"], opacity: [0, p.opacity, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeIn",
            repeatDelay: Math.random() * 4 + 2,
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   GALAXY ORB — central nebula glow behind panel
═══════════════════════════════════════════════════════════════════ */
function GalaxyOrb({ isDark }: { isDark: boolean }) {
  return (
    <motion.div
      className="absolute pointer-events-none z-0"
      style={{
        right: "-5%",
        top: "5%",
        width: "65%",
        height: "90%",
      }}
      animate={{ scale: [1, 1.04, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Outer nebula */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 70% at 55% 45%, rgba(99,102,241,0.18) 0%, rgba(168,85,247,0.10) 45%, transparent 75%)"
            : "radial-gradient(ellipse 80% 70% at 55% 45%, rgba(99,102,241,0.10) 0%, rgba(168,85,247,0.06) 45%, transparent 75%)",
          filter: "blur(40px)",
        }}
      />
      {/* Inner core */}
      <motion.div
        className="absolute"
        style={{
          top: "20%",
          left: "25%",
          width: "50%",
          height: "60%",
          background: isDark
            ? "radial-gradient(ellipse at center, rgba(139,92,246,0.22) 0%, rgba(79,70,229,0.12) 50%, transparent 80%)"
            : "radial-gradient(ellipse at center, rgba(139,92,246,0.12) 0%, transparent 70%)",
          filter: "blur(24px)",
        }}
        animate={{ scale: [1, 1.08, 1], rotate: [0, 5, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   CORNER BRACKETS
═══════════════════════════════════════════════════════════════════ */
function Corners({ t }: { t: typeof tk.dark }) {
  return (
    <>
      {[
        "top-0 left-0 border-t border-l",
        "top-0 right-0 border-t border-r",
        "bottom-0 left-0 border-b border-l",
        "bottom-0 right-0 border-b border-r",
      ].map((c, i) => (
        <motion.div
          key={i}
          className={cn("absolute w-5 h-5", t.corner, c)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
        />
      ))}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   DATA READOUT
═══════════════════════════════════════════════════════════════════ */
function DataReadout({ t }: { t: typeof tk.dark }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 80);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      className={cn(
        "absolute top-3 left-4 z-10 font-mono text-[10px] leading-tight pointer-events-none select-none",
        t.dataText,
      )}
    >
      <div>SYS:ACTIVE</div>
      <div>SCAN:{String(tick % 9999).padStart(4, "0")}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FLOATING BG PRODUCT  — holographic orb style
═══════════════════════════════════════════════════════════════════ */
const FLOAT_ACCENTS = [
  {
    ring: "rgba(99,102,241,0.90)",
    glow: "rgba(99,102,241,0.30)",
    border: "rgba(99,102,241,0.45)",
    dot: "#818cf8",
  },
  {
    ring: "rgba(168,85,247,0.90)",
    glow: "rgba(168,85,247,0.30)",
    border: "rgba(168,85,247,0.45)",
    dot: "#c084fc",
  },
  {
    ring: "rgba(59,130,246,0.90)",
    glow: "rgba(59,130,246,0.28)",
    border: "rgba(59,130,246,0.40)",
    dot: "#60a5fa",
  },
];

function FloatingBgProduct({
  product,
  size,
  delay,
}: {
  product: Product;
  size: ContainerSize;
  delay: number;
}) {
  const controls = useAnimation();
  const accent = FLOAT_ACCENTS[Math.round(delay * 10) % 3];

  useEffect(() => {
    const edges = ["top", "bottom", "left", "right"] as const;
    const loop = async () => {
      while (true) {
        const start = getEdgePoint(size, edges[Math.floor(Math.random() * 4)]);
        const end = getEdgePoint(size, edges[Math.floor(Math.random() * 4)]);
        const mid = {
          x: size.width * 0.15 + Math.random() * size.width * 0.7,
          y: size.height * 0.15 + Math.random() * size.height * 0.7,
        };
        await controls.set({ x: start.x, y: start.y, opacity: 0, scale: 0.5 });
        await controls.start({
          x: [start.x, mid.x, end.x],
          y: [start.y, mid.y, end.y],
          opacity: [0, 0.75, 0],
          scale: [0.5, 1, 0.5],
          transition: { duration: 12 + Math.random() * 8, ease: "easeInOut" },
        });
      }
    };
    const tid = setTimeout(loop, delay * 1000);
    return () => clearTimeout(tid);
  }, [size]);

  return (
    <motion.div animate={controls} className="absolute pointer-events-none" style={{ width: 56, height: 56 }}>
      {/* Outer soft aura */}
      <div
        className="absolute rounded-full"
        style={{
          inset: -16,
          background: `radial-gradient(circle, ${accent.glow} 0%, transparent 68%)`,
          filter: "blur(12px)",
        }}
      />
      {/* Spinning conic ring */}
      <motion.div
        className="absolute rounded-full"
        style={{ inset: -4 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4 + (Math.round(delay * 10) % 3), repeat: Infinity, ease: "linear" }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: `conic-gradient(from 0deg, transparent 55%, ${accent.ring} 72%, rgba(255,255,255,0.75) 82%, transparent 96%)`,
          }}
        />
      </motion.div>
      {/* Static thin border ring */}
      <div
        className="absolute rounded-full"
        style={{ inset: -1, border: `1px solid ${accent.border}` }}
      />
      {/* Frosted glass orb */}
      <div
        className="relative w-14 h-14 rounded-full overflow-hidden"
        style={{
          background: "rgba(8,6,26,0.65)",
          backdropFilter: "blur(14px)",
          boxShadow: `0 0 22px ${accent.glow}, inset 0 1px 0 rgba(255,255,255,0.18)`,
        }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover opacity-65"
        />
        {/* Holographic top-left shine */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.24) 0%, transparent 45%, rgba(139,92,246,0.14) 100%)",
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{ background: "linear-gradient(to top, rgba(4,2,18,0.6), transparent)" }}
        />
      </div>
      {/* Tiny orbiting dot */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: -360 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
      >
        <div
          className="absolute rounded-full"
          style={{
            width: 5, height: 5,
            top: -2, left: "50%", marginLeft: -2.5,
            background: accent.dot,
            boxShadow: `0 0 7px ${accent.dot}`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   KEY PRODUCT SPOTLIGHT
═══════════════════════════════════════════════════════════════════ */
function KeyProductSpotlight({
  product,
  size,
  onComplete,
  onShow,
  t,
}: {
  product: Product;
  size: ContainerSize;
  onComplete: () => void;
  onShow: (p: Product) => void;
  t: typeof tk.dark;
}) {
  const controls = useAnimation();
  useEffect(() => {
    const edges = ["top", "bottom", "left", "right"] as const;
    const run = async () => {
      const start = getEdgePoint(size, edges[Math.floor(Math.random() * 4)]);
      const center = { x: size.width / 2 - 48, y: size.height / 2 - 48 };
      await controls.set({
        x: start.x,
        y: start.y,
        opacity: 0,
        scale: 0.5,
        rotate: -10,
      });
      await controls.start({
        x: center.x,
        y: center.y,
        opacity: 1,
        scale: 1.15,
        rotate: 0,
        transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
      });
      await controls.start({
        scale: 1,
        transition: { duration: 0.35, ease: "easeOut" },
      });
      onShow(product);
      await new Promise((r) => setTimeout(r, 2200));
      await controls.start({
        scale: 0.7,
        opacity: 0,
        y: center.y - 60,
        transition: { duration: 0.55, ease: "easeIn" },
      });
      onComplete();
    };
    run();
  }, [product]);

  return (
    <motion.div animate={controls} className="absolute z-20">
      {/* Pulse rings */}
      <motion.div
        className={cn("absolute rounded-2xl border", t.spotRing1)}
        animate={{ scale: [1, 1.5, 2], opacity: [0.6, 0.2, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
        style={{ inset: -8, borderRadius: 20 }}
      />
      <motion.div
        className={cn("absolute rounded-2xl border", t.spotRing2)}
        animate={{ scale: [1, 1.8, 2.4], opacity: [0.4, 0.15, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeOut",
          delay: 0.4,
        }}
        style={{ inset: -16, borderRadius: 24 }}
      />
      {/* Card */}
      <div
        className={cn(
          "relative w-24 h-24 rounded-2xl overflow-hidden border shadow-2xl backdrop-blur-md",
          t.spotCard,
        )}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/20" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{ skewX: "-20deg" }}
        />
      </div>
      {/* Glow */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center,rgba(99,102,241,0.35),transparent 70%)",
          filter: "blur(22px)",
          zIndex: -1,
          margin: -20,
        }}
      />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   METADATA DISPLAY
═══════════════════════════════════════════════════════════════════ */
const MetadataDisplay = memo(
  ({ product, t }: { product: Product | null; t: typeof tk.dark }) => (
    <AnimatePresence mode="wait">
      {product && (
        <motion.div
          key={product.id}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none whitespace-nowrap"
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div
            className={cn(
              "rounded-xl border px-5 py-2.5 shadow-2xl backdrop-blur-xl",
              t.metaCard,
            )}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse",
                  t.metaDot,
                )}
              />
              <span
                className={cn("font-medium text-sm tracking-wide", t.metaText)}
              >
                {product.name}
              </span>
              {product.price && (
                <>
                  <span className={cn("w-px h-3.5 flex-shrink-0", t.metaDiv)} />
                  <span className={cn("text-sm font-semibold", t.metaPrice)}>
                    {product.price}
                  </span>
                </>
              )}
              {product.score && (
                <>
                  <span className={cn("w-px h-3.5 flex-shrink-0", t.metaDiv)} />
                  <span className={cn("text-xs", t.metaStar)}>
                    ★ {product.score}
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-indigo-500/15 blur-lg rounded-full" />
        </motion.div>
      )}
    </AnimatePresence>
  ),
);

/* ═══════════════════════════════════════════════════════════════════
   HERO TEXT
═══════════════════════════════════════════════════════════════════ */
function HeroText({
  trans,
  t,
}: {
  trans: ReturnType<typeof useTranslations>;
  t: typeof tk.dark;
}) {
  const words = String(trans("hero.title")).split(" ");
  return (
    <div className="space-y-8 relative z-10">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 backdrop-blur-sm",
          t.badge,
        )}
      >
        <span
          className={cn("w-1.5 h-1.5 rounded-full animate-pulse", t.badgeDot)}
        />
        <span className="text-xs font-medium tracking-widest uppercase">
          {trans("hero.eyebrow")}
        </span>
      </motion.div>

      {/* Title */}
      <h1 className="text-5xl lg:text-7xl font-black leading-[0.92] tracking-tight capitalize">
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block mr-3"
            initial={{ opacity: 0, y: 60, skewY: 8 }}
            animate={{ opacity: 1, y: 0, skewY: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2 + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {i % 3 === 1 ? (
              <span className="relative">
                <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                  {word}
                </span>
                {/* Galaxy glow under gradient word */}
                <span
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 bg-clip-text text-transparent blur-sm opacity-60 pointer-events-none"
                  aria-hidden
                >
                  {word}
                </span>
              </span>
            ) : (
              <span className={t.text}>{word}</span>
            )}
          </motion.span>
        ))}
      </h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className={cn(
          "text-lg leading-relaxed max-w-md font-light",
          t.textMuted,
        )}
      >
        {trans("hero.description")}
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="flex flex-wrap gap-4"
      >
        {/* Primary */}
        <Link href="#contact">
          <motion.div
            className="relative group inline-flex"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 blur-md opacity-55 group-hover:opacity-80 transition-opacity duration-300" />
            <div className="relative bg-gradient-to-r from-indigo-500 to-purple-500 hover:bg-[#0052cc] text-white px-7 py-3 rounded-full font-semibold text-sm tracking-wide shadow-lg transition-colors duration-200">
              {trans("hero.cta.start")}
              <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </motion.div>
        </Link>

        {/* Secondary */}
        <Link href="#products">
          <motion.div
            className={cn(
              "inline-flex items-center border px-7 py-3 rounded-full font-medium text-sm backdrop-blur-sm transition-all duration-300",
              t.ctaSecondary,
            )}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {trans("hero.cta.explore")}
          </motion.div>
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="flex gap-8 pt-2"
      >
        {[
          [
            trans("hero.counter-products.value"),
            trans("hero.counter-products.label"),
          ],
          [
            trans("hero.counter-accuracy.value"),
            trans("hero.counter-accuracy.label"),
          ],
          [trans("hero.counter-live.value"), trans("hero.counter-live.label")],
        ].map(([v, l], i) => (
          <div key={i} className="flex flex-col">
            <span className={cn("font-bold text-xl", t.text)}>{v}</span>
            <span
              className={cn("text-xs tracking-widest uppercase", t.statLabel)}
            >
              {l}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   RUNNING TEXT / MARQUEE — cnippet-style single-row stats bar
═══════════════════════════════════════════════════════════════════ */
const STATS_MARQUEE = [
  { value: "10K+", label: "PRODUCTS LAUNCHED", emoji: "🚀" },
  { value: "99%",  label: "SYSTEM ACCURACY",   emoji: "🎯" },
  { value: "24/7", label: "UPTIME GUARANTEED", emoji: "⚡" },
  { value: "$5M+", label: "CLIENT REVENUE GENERATED", emoji: "💰" },
  { value: "200+", label: "BUSINESSES SCALED", emoji: "📈" },
  { value: "5",    label: "TECHNOLOGY PILLARS", emoji: "🧠" },
  { value: "50+",  label: "ACTIVE PROJECTS",   emoji: "🏗️" },
  { value: "100%", label: "CLIENT SATISFACTION", emoji: "⭐" },
];

function HeroRunningText({ isDark }: { isDark: boolean }) {
  const items = [...STATS_MARQUEE, ...STATS_MARQUEE, ...STATS_MARQUEE, ...STATS_MARQUEE];

  return (
    <motion.div
      className="absolute bottom-0 left-0 right-0 z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.2 }}
    >
      <div
        className="border-y overflow-hidden"
        style={{
          borderColor: isDark ? "rgba(255,255,255,0.10)" : "rgba(99,102,241,0.15)",
          background: isDark ? "rgba(0,0,0,0.30)" : "rgba(255,255,255,0.40)",
          backdropFilter: "blur(6px)",
        }}
      >
        <motion.div
          className="flex whitespace-nowrap py-2"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          {items.map((stat, i) => (
            <div key={i} className="flex items-center shrink-0 px-6 gap-2">
              {/* Bold accent value */}
              <span
                className="font-mono font-bold text-sm tracking-wide"
                style={{ color: isDark ? "#a5b4fc" : "#4f46e5" }}
              >
                {stat.value}
              </span>
              {/* Faded label */}
              <span
                className="font-mono font-medium text-sm tracking-widest uppercase"
                style={{ color: isDark ? "rgba(255,255,255,0.45)" : "rgba(15,10,30,0.45)" }}
              >
                {stat.label}
              </span>
              {/* Emoji */}
              <span className="text-sm">{stat.emoji}</span>
              {/* Dot separator */}
              <span
                className="ml-4 text-xs"
                style={{ color: isDark ? "rgba(255,255,255,0.20)" : "rgba(99,102,241,0.30)" }}
              >
                ●
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════════ */
export default function ComponentHero() {
  const trans = useTranslations();
  const locale = useLocale();

  // ← same as Header.tsx
  const { isDarkMode } = useDarkMode();
  const theme = isDarkMode ? tk.dark : tk.light;

  const productsMap = { id: productsId, en: productsEn, zh: productsZh };
  const sampleProducts: Product[] =
    productsMap[locale as keyof typeof productsMap] || [];
  const keyProducts = sampleProducts.slice(0, 5);
  const backgroundProducts = sampleProducts.slice(5);

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({
    width: 700,
    height: 500,
  });
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [keyIndex, setKeyIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  const { sx, sy } = useMouseMagnet(containerRef);

  const bgItems = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        product:
          backgroundProducts[i % Math.max(backgroundProducts.length, 1)] ||
          sampleProducts[0],
        delay: i * 0.85,
      })),
    [sampleProducts],
  );

  useEffect(() => {
    setMounted(true);
    const resize = () => {
      if (containerRef.current) {
        const r = containerRef.current.getBoundingClientRect();
        setContainerSize({ width: r.width, height: r.height });
      }
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <section
      className={cn(
        "relative min-h-screen flex items-center overflow-hidden transition-colors duration-500",
        theme.sectionBg,
      )}
    >
      {/* ── Galaxy Star Canvas ── */}
      <GalaxyCanvas isDark={isDarkMode} className="z-0" />

      {/* ── Nebula Orb behind right panel ── */}
      <GalaxyOrb isDark={isDarkMode} />

      {/* ── Warp particle streaks ── */}
      {isDarkMode && <WarpParticles />}

      {/* ── HoleBackground (full-section) ── */}
      <HoleBackground
        strokeColor={theme.holeStroke}
        numberOfLines={48}
        numberOfDiscs={48}
        particleRGBColor={theme.holeParticle}
        className={theme.holeOpacity}
      />

      {/* Light-mode overlay softener */}
      {!isDarkMode && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 65% 40%,rgba(224,231,255,0.5),transparent)",
          }}
        />
      )}

      <div className="container mx-auto px-6 py-20 pb-16 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT — text */}
        <HeroText trans={trans} t={theme} />

        {/* RIGHT — visualiser panel */}
        <motion.div
          ref={containerRef}
          className={cn(
            "relative h-[520px] lg:h-[580px] overflow-hidden transition-colors duration-300",
          )}
          style={{
            rotateX: useTransform(sy, (v) => -v),
            rotateY: sx,
            transformPerspective: 1200,
          }}
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Galaxy mini-canvas inside panel */}
          <GalaxyCanvas isDark={isDarkMode} className="opacity-70 z-0" />
          {/* Grid lines */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[20, 40, 60, 80].map((pct) => (
              <motion.div
                key={`h${pct}`}
                className="absolute left-0 right-0 h-px"
                style={{ top: `${pct}%`, background: theme.gridLine }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2, delay: pct / 80 }}
              />
            ))}
            {[25, 50, 75].map((pct) => (
              <motion.div
                key={`v${pct}`}
                className="absolute top-0 bottom-0 w-px"
                style={{ left: `${pct}%`, background: theme.gridLineV }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 2, delay: pct / 150 }}
              />
            ))}
          </div>

          <ScanLine t={theme} />
          <Corners t={theme} />
          {/* <DataReadout t={theme} /> */}

          {/* Interactive 3D Robot */}
          <InteractiveRobotSpline 
            scene="https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode"
            className="absolute inset-0 z-10"
          />

        </motion.div>
      </div>

      {/* ── Running Text Marquee ── */}
      <HeroRunningText isDark={isDarkMode} />
    </section>
  );
}
