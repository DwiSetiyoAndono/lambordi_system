"use client";

import { motion, useInView, useAnimation, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslations, useLocale } from "next-intl";
import { useDarkMode } from "@/contexts/dark-mode-context";
import GalaxyCanvas from "@/components/galaxy-canvas";

import statsId from "@/data/stats/id.json";
import statsEn from "@/data/stats/en.json";
import statsZh from "@/data/stats/zh.json";
// ─────────────────────────────────────────────────────────────
// Data & Types
// ─────────────────────────────────────────────────────────────
interface Stat {
  label: string;
  value: string | number;
  suffix?: string;
  icon?: React.ReactNode;
  gradient: string;
  description?: string;
}
const tk = {
  dark: {
    sectionBg:
      "bg-[radial-gradient(ellipse_90%_70%_at_50%_30%,#0d0b2e_0%,#060418_40%,#020108_100%)]",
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

function useAnimatedCounter(end: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (!startOnView || !isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function: easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, startOnView, isInView]);

  return { count, ref, controls };
}
function StatsBackground({ t, isDark }: { t: typeof tk.dark; isDark: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Galaxy star canvas */}
      <GalaxyCanvas isDark={isDark} className="opacity-80" />

      {/* Nebula orbs */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: "10%", left: "15%", width: "45%", height: "60%",
          background: isDark
            ? "radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 68%)"
            : "radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 68%)",
          filter: "blur(48px)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          bottom: "5%", right: "10%", width: "40%", height: "50%",
          background: isDark
            ? "radial-gradient(ellipse, rgba(168,85,247,0.10) 0%, transparent 68%)"
            : "radial-gradient(ellipse, rgba(168,85,247,0.06) 0%, transparent 68%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)"
            : "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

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

export default function StatsSecond() {
  const trans = useTranslations();
  const locale = useLocale();
  const { isDarkMode } = useDarkMode();
  const theme = isDarkMode ? tk.dark : tk.light;

  const statsMap = { id: statsId, en: statsEn, zh: statsZh };
  const stats: Stat[] = (statsMap[locale as keyof typeof statsMap] ||
    statsId) as Stat[];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || stats.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % stats.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, stats.length]);

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-150px" });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const parallaxX = useTransform(() => {
    if (typeof window === "undefined") return 0;
    return (mousePosition.x - window.innerWidth / 2) * 0.015;
  });

  const parallaxY = useTransform(() => {
    if (typeof window === "undefined") return 0;
    return (mousePosition.y - window.innerHeight / 2) * 0.015;
  });

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative mt-0 py-24 md:pb-32 px-4 md:px-6 lg:px-8 overflow-hidden transition-colors duration-500",
        theme.sectionBg,
      )}
    >
      {/* Background Effects */}
      <StatsBackground t={theme} isDark={isDarkMode} />
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: parallaxX, y: parallaxY }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
      </motion.div>

      <div
        className={cn(
          "absolute bottom-0 inset-x-0 h-32 pointer-events-none bg-gradient-to-t to-transparent",
          theme.vignette,
        )}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header (Optional) */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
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
            {trans("hero.stats.badge") || "Key Metrics"}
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
            {trans("hero.stats.title")}{" "}
            <motion.span
              className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 100%" }}
            >
              {trans("hero.stats.highlight") || "Our Impact"}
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

        {/* Mobile: Automated Slider with Manual Drag */}
        <div className="md:hidden relative group/slider">
          <div className="relative overflow-hidden px-4">
            <motion.div
              className="flex gap-6 cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ 
                left: -(stats.length - 1) * 304, // Card width (280) + gap (24)
                right: 0 
              }}
              animate={{ x: -(currentIndex * 304) }}
              onDragStart={() => setIsAutoPlaying(false)}
              onDragEnd={(e, info) => {
                const threshold = 50;
                if (info.offset.x < -threshold) {
                  setCurrentIndex((prev) => Math.min(prev + 1, stats.length - 1));
                } else if (info.offset.x > threshold) {
                  setCurrentIndex((prev) => Math.max(prev - 1, 0));
                }
                // Resume autoplay after a delay
                setTimeout(() => setIsAutoPlaying(true), 5000);
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {stats.map((stat, index) => (
                <div key={`mobile-${index}`} className="shrink-0">
                  <StatCard
                    stat={stat}
                    index={index}
                    isMobile
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {stats.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrentIndex(i);
                  setIsAutoPlaying(false);
                  setTimeout(() => setIsAutoPlaying(true), 5000);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  currentIndex === i 
                    ? "w-8 bg-gradient-to-r from-indigo-500 to-purple-500" 
                    : "w-2 bg-white/20"
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          
          {/* Visual Fades */}
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background/40 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background/40 to-transparent pointer-events-none" />
        </div>

        {/* Desktop: Staggered Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1], // custom ease for premium feel
              }}
            >
              <StatCard stat={stat} index={index} />
            </motion.div>
          ))}
        </div>

        {/* Decorative bottom accent */}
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
              {trans("hero.stats.footer")}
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

      {/* CSS for custom animations */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow linear infinite;
        }
      `}</style>
    </section>
  );
}
