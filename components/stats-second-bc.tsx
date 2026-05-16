"use client";

import {
  motion,
  useInView,
  useAnimation,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { cn } from "@/lib/utils";
import { useTranslations, useLocale } from "next-intl";

// ← Same pattern as Header.tsx / ComponentHero
import { useDarkMode } from "@/contexts/dark-mode-context";

// Import JSON data (same pattern as products)
import statsId from "@/data/stats/id.json";
import statsEn from "@/data/stats/en.json";
import statsZh from "@/data/stats/zh.json";

/* ═══════════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════════ */
interface Stat {
  label: string;
  value: number;
  suffix?: string;
  gradient: string;
  description?: string;
  particles?: number;
}

/* ═══════════════════════════════════════════════════════════════════
   DESIGN TOKENS — dark / light (mirrors ComponentHero pattern)
═══════════════════════════════════════════════════════════════════ */
const tk = {
  dark: {
    sectionBg:
      "bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,#1e1b4b_0%,#0f0a1e_50%,#050308_100%)]",
    text: "text-white",
    textMuted: "text-white/50",
    badge: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
    badgeDot: "bg-indigo-400",
    statLabel: "text-white/40",
    statValue: "text-white",
    cardBg: "bg-white/5 backdrop-blur-xl border-white/10",
    cardHover: "hover:border-white/20 hover:bg-white/10",
    cardShadow: "shadow-lg shadow-black/20",
    gradientGlow: "opacity-20 blur-2xl",
    borderGradient: "from-indigo-500 via-purple-500 to-pink-500",
    particle: "bg-white/40",
    divider: "bg-gradient-to-r from-transparent via-white/20 to-transparent",
    corner: "bg-indigo-400/50",
    hoverGlow: "bg-gradient-to-br",
    scanLine: "via-indigo-400/60",
    vignette: "from-black/40",
    holeStroke: "#4338ca",
    holeParticle: [139, 120, 255] as [number, number, number],
    holeOpacity: "opacity-60",
  },
  light: {
    sectionBg:
      "bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,#ede9fe_0%,#f5f3ff_50%,#faf9ff_100%)]",
    text: "text-slate-900",
    textMuted: "text-slate-500",
    badge: "border-indigo-400/40 bg-indigo-100/70 text-indigo-600",
    badgeDot: "bg-indigo-500",
    statLabel: "text-slate-400",
    statValue: "text-slate-900",
    cardBg: "bg-white/60 backdrop-blur-xl border-indigo-200/40",
    cardHover: "hover:border-indigo-300 hover:bg-white/80",
    cardShadow: "shadow-xl shadow-indigo-200/30",
    gradientGlow: "opacity-15 blur-3xl",
    borderGradient: "from-indigo-400 via-purple-400 to-pink-400",
    particle: "bg-slate-400/40",
    divider:
      "bg-gradient-to-r from-transparent via-slate-300/40 to-transparent",
    corner: "bg-indigo-400/40",
    hoverGlow: "bg-gradient-to-br",
    scanLine: "via-indigo-500/40",
    vignette: "from-white/30",
    holeStroke: "#818cf8",
    holeParticle: [99, 102, 241] as [number, number, number],
    holeOpacity: "opacity-45",
  },
} as const;

/* ═══════════════════════════════════════════════════════════════════
   UTILS: Animated Counter Hook
═══════════════════════════════════════════════════════════════════ */
function useAnimatedCounter(end: number, duration = 2500, startOnView = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!startOnView || (!isInView && hasStarted)) return;
    if (isInView && !hasStarted) {
      setHasStarted(true);
      const controls = animate(0, end, {
        duration: duration / 1000,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (value) => setCount(Math.round(value)),
      });
      return () => controls.stop();
    }
    if (!startOnView) {
      setCount(end);
      setHasStarted(true);
    }
  }, [end, duration, startOnView, isInView, hasStarted]);

  return { count, ref, isInView, hasStarted };
}

function GridBackground() {
  const [isMounted, setIsMounted] = useState(false);

  // Only run random logic after hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Pre-generate stable positions for SSR (fallback)
  // These are deterministic so server/client match
  const ssrPositions = [
    { x: "20%", y: "30%" },
    { x: "80%", y: "70%" },
    { x: "50%", y: "20%" },
    { x: "30%", y: "80%" },
    { x: "70%", y: "40%" },
    { x: "10%", y: "60%" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow spots - static, no random */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      {/* Animated particles - ONLY render on client to avoid hydration mismatch */}
      {isMounted &&
        [...Array(6)].map((_, i) => {
          // Now safe to use Math.random() since we're on client
          const startX = Math.random() * 100;
          const startY = Math.random() * 100;
          const duration = 3 + Math.random() * 2;
          const delay = i * 0.5;

          return (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-white/30"
              initial={{
                x: `${startX}%`,
                y: `${startY}%`,
                opacity: 0,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                y: [null, `${startY - 30}%`], // Move upward
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay,
                ease: "easeOut",
              }}
            />
          );
        })}

      {/* Fallback: Static particles for SSR (no animation, but prevents mismatch) */}
      {!isMounted &&
        [...Array(6)].map((_, i) => (
          <div
            key={`particle-ssr-${i}`}
            className="absolute w-1 h-1 rounded-full bg-white/10"
            style={{
              left: ssrPositions[i].x,
              top: ssrPositions[i].y,
            }}
          />
        ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   UTILS: Mouse Magnet Hook (same as ComponentHero)
═══════════════════════════════════════════════════════════════════ */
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
      mx.set((e.clientX - r.left - r.width / 2) * 0.03);
      my.set((e.clientY - r.top - r.height / 2) * 0.03);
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
   BACKGROUND: Grid + Particles + Scan Line
═══════════════════════════════════════════════════════════════════ */
function StatsBackground({ t }: { t: typeof tk.dark }) {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated Grid */}
      <motion.div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "50px 50px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating Orbs */}
      {[
        {
          color: "bg-blue-500/20",
          size: "w-80 h-80",
          x: "20%",
          y: "30%",
          delay: 0,
        },
        {
          color: "bg-purple-500/20",
          size: "w-96 h-96",
          x: "80%",
          y: "70%",
          delay: 1,
        },
        {
          color: "bg-cyan-400/15",
          size: "w-64 h-64",
          x: "50%",
          y: "10%",
          delay: 2,
        },
      ].map((orb, i) => (
        <motion.div
          key={`orb-${i}`}
          className={cn("absolute rounded-full blur-3xl", orb.color, orb.size)}
          style={{ left: orb.x, top: orb.y }}
          animate={{
            y: [0, -30, 0, 30, 0],
            x: [0, 20, 0, -20, 0],
            scale: [1, 1.1, 1, 0.95, 1],
            opacity: [0.3, 0.5, 0.3, 0.4, 0.3],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}

      {/* Rising Particles (client-only) */}
      {isMounted &&
        [...Array(15)].map((_, i) => {
          const startX = Math.random() * 100;
          const startY = 100 + Math.random() * 20;
          const duration = 4 + Math.random() * 4;
          const drift = (Math.random() - 0.5) * 30;
          return (
            <motion.div
              key={`particle-${i}`}
              className={cn("absolute w-1 h-1 rounded-full", t.particle)}
              initial={{
                x: `${startX}%`,
                y: `${startY}%`,
                opacity: 0,
                scale: 0,
              }}
              animate={{
                y: [`${startY}%`, `${startY - 60}%`, `${startY - 120}%`],
                x: [
                  `${startX}%`,
                  `${startX + drift}%`,
                  `${startX + drift * 0.5}%`,
                ],
                opacity: [0, 0.7, 0.4, 0],
                scale: [0, 1, 0.7, 0],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay: i * 0.25,
                ease: "easeOut",
              }}
            />
          );
        })}

      {/* Scan Line */}
      <motion.div
        className={cn(
          "absolute inset-x-0 h-px bg-gradient-to-r from-transparent to-transparent",
          t.scanLine,
        )}
        animate={{ top: ["-10%", "110%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        style={{ opacity: 0.4 }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   CARD: Stat Card with Full Animations
═══════════════════════════════════════════════════════════════════ */
interface StatCardProps {
  stat: Stat;
  index: number;
  isMobile?: boolean;
}

function StatCard({ stat, index, isMobile = false }: StatCardProps) {
  const { count, ref } = useAnimatedCounter(
    typeof stat.value === "number" ? stat.value : 0,
  );

  const cardRef = useRef<HTMLDivElement>(null);
  const isHovered = useInView(cardRef, { margin: "-20px", once: false });

  // Format display value
  const displayValue = `${count}${stat.suffix || ""}`;

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "relative group",
        "flex flex-col items-center",
        isMobile ? "w-[280px] shrink-0" : "",
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      {/* Glassmorphism Card */}
      <div
        ref={ref}
        className={cn(
          "relative w-full",
          "p-6 md:p-8 rounded-2xl",
          "bg-white/5 dark:bg-white/5 backdrop-blur-xl",
          "border border-white/10 dark:border-white/10",
          "shadow-lg shadow-black/5",
          "transition-all duration-300",
          "hover:border-white/20 hover:shadow-xl hover:shadow-black/10",
          "overflow-hidden",
        )}
      >
        {/* Gradient Glow Effect */}
        <div
          className={cn(
            "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
            "bg-gradient-to-br",
            stat.gradient,
            "blur-2xl -z-10",
          )}
          style={{ transform: "scale(1.5)" }}
        />

        {/* Animated Border Gradient */}
        <div className="absolute inset-0 rounded-2xl p-[1px] overflow-hidden -z-5">
          <div
            className={cn(
              "w-full h-full rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
              "bg-gradient-to-r",
              stat.gradient,
              "animate-spin-slow",
            )}
            style={{
              animationDuration: "8s",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "xor",
              WebkitMaskComposite: "xor",
              padding: "1px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center gap-4">
          {/* Animated Number with Gradient Text */}
          <motion.div
            className="relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <span
              className={cn(
                "text-4xl md:text-5xl lg:text-6xl font-bold",
                "bg-gradient-to-br",
                stat.gradient,
                "bg-clip-text text-transparent",
                "transition-all duration-300",
                // ✨ Hover: Solid dark color
                "group-hover:text-foreground/95 group-hover:bg-none",
                "group-hover:drop-shadow-lg",
              )}
            >
              {displayValue}
            </span>

            {/* Subtle pulse effect on the number */}
            <motion.div
              className={cn(
                "absolute inset-0 rounded-lg -z-10",
                "bg-gradient-to-br",
                stat.gradient,
                "opacity-20 blur-xl",
              )}
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Label */}
          <div className="space-y-1">
            <p className="text-sm md:text-base font-semibold text-foreground/90 uppercase tracking-wider">
              {stat.label}
            </p>
            {stat.description && (
              <p className="text-xs text-foreground/50 font-medium">
                {stat.description}
              </p>
            )}
          </div>

          {/* Decorative divider */}
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
        </div>

        {/* Corner accent */}
        <div
          className={cn(
            "absolute top-4 right-4 w-2 h-2 rounded-full opacity-50",
            "bg-gradient-to-br",
            stat.gradient,
            "group-hover:opacity-100 group-hover:scale-150 transition-all duration-300",
          )}
        />
      </div>

      {/* Floating particle effect on hover */}
      <motion.div
        className={cn(
          "absolute -top-2 -right-2 w-3 h-3 rounded-full pointer-events-none",
          "bg-gradient-to-br",
          stat.gradient,
        )}
        initial={{ opacity: 0, scale: 0 }}
        animate={
          isHovered
            ? {
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                y: [-10, -40],
              }
            : {}
        }
        transition={{ duration: 1.5 }}
      />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════════ */
export default function StatsSecond() {
  const trans = useTranslations();
  const locale = useLocale();
  const { isDarkMode } = useDarkMode();
  const theme = isDarkMode ? tk.dark : tk.light;

  // Load stats based on locale (same pattern as products)
  const statsMap = { id: statsId, en: statsEn, zh: statsZh };
  const stats: Stat[] = (statsMap[locale as keyof typeof statsMap] ||
    statsId) as Stat[];

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-150px" });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { sx, sy } = useMouseMagnet(sectionRef);

  // Global mouse tracking for parallax overlay
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const parallaxX = useTransform(
    () => (mousePosition.x - window.innerWidth / 2) * 0.015,
  );
  const parallaxY = useTransform(
    () => (mousePosition.y - window.innerHeight / 2) * 0.015,
  );

  // Header translations
  const header = useMemo(
    () => ({
      badge: trans("stats.badge") || "Trusted by Industry Leaders",
      title: trans("stats.title") || "Proven Results,",
      highlight: trans("stats.highlight") || "Measurable Impact",
      footer: trans("stats.footer") || "Scroll to explore our ecosystem",
    }),
    [trans],
  );

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative -mt-20 pb-24 md:pb-32 px-4 md:px-6 lg:px-8 overflow-hidden transition-colors duration-500",
        theme.sectionBg,
      )}
    >
      {/* Background Effects */}
      <StatsBackground t={theme} />

      {/* Parallax Gradient Overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: parallaxX, y: parallaxY }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/30 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_70%)]" />
      </motion.div>

      {/* Bottom Vignette */}
      <div
        className={cn(
          "absolute bottom-0 inset-x-0 h-32 pointer-events-none bg-gradient-to-t to-transparent",
          theme.vignette,
        )}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className={cn(
              "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-medium mb-4 backdrop-blur-sm",
              theme.badge,
            )}
            initial={{ scale: 0.95 }}
            animate={isInView ? { scale: 1 } : { scale: 1 }}
            transition={{ delay: 0.15 }}
          >
            <motion.span
              className={cn("w-1.5 h-1.5 rounded-full", theme.badgeDot)}
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.75, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            {header.badge}
          </motion.span>

          <motion.h2
            className={cn(
              "text-2xl md:text-3xl lg:text-4xl font-bold",
              theme.text,
            )}
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            {header.title}{" "}
            <motion.span
              className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 100%" }}
            >
              {header.highlight}
            </motion.span>
          </motion.h2>

          <motion.div
            className="mx-auto mt-4 w-28 h-px rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 1, opacity: 1 }
            }
            transition={{ delay: 0.4, duration: 0.7 }}
          />
        </motion.div>

        {/* Mobile: Infinite Marquee */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <motion.div
              className="flex gap-5"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
              whileHover={{ animationDuration: "24s" }}
            >
              {[...stats, ...stats].map((stat, index) => (
                <motion.div
                  key={`mobile-${index}`}
                  whileHover={{ scale: 1.04, zIndex: 10 }}
                  transition={{ type: "spring", stiffness: 280 }}
                >
                  <StatCard
                    stat={stat}
                    index={index % stats.length}
                    isMobile
                    t={theme}
                  />
                </motion.div>
              ))}
            </motion.div>
            {/* Fade Edges */}
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background via-background/85 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background via-background/85 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Desktop: Staggered Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 1, y: 60, rotateX: -15 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, rotateX: 0 }
                  : { opacity: 1, y: 30 }
              }
              transition={{
                duration: 0.75,
                delay: index * 0.14,
                type: "spring",
                stiffness: 85,
                damping: 16,
              }}
              whileHover={{ z: 10 }}
            >
              <StatCard stat={stat} index={index} t={theme} />
            </motion.div>
          ))}
        </div>

        {/* Footer Accent */}
        <motion.div
          className="hidden md:flex justify-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div
            className="flex items-center gap-4 text-sm"
            style={{ color: "var(--foreground)", opacity: 0.45 }}
          >
            <motion.div
              className="w-14 h-px bg-gradient-to-r from-transparent to-current/30"
              animate={{
                scaleX: [0.85, 1.15, 0.85],
                opacity: [0.35, 0.65, 0.35],
              }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <motion.span
              animate={{ opacity: [0.4, 0.85, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              {header.footer}
            </motion.span>
            <motion.div
              className="w-14 h-px bg-gradient-to-l from-transparent to-current/30"
              animate={{
                scaleX: [0.85, 1.15, 0.85],
                opacity: [0.35, 0.65, 0.35],
              }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.4 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Custom Keyframes */}
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)}50%{transform:translateY(-15px)} }
        @keyframes pulse-glow { 0%,100%{box-shadow:0 0 20px rgba(99,102,241,0.25)}50%{box-shadow:0 0 45px rgba(139,92,246,0.45)} }
        .animate-float{animation:float 5.5s ease-in-out infinite}
        .animate-pulse-glow{animation:pulse-glow 2.2s ease-in-out infinite}
      `}</style>
    </section>
  );
}
