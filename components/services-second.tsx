"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, BrainCircuit, GraduationCap, Network, Hexagon, Code2 } from "lucide-react";
import { useRef, useState, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useDarkMode } from "@/contexts/dark-mode-context";
import GalaxyCanvas from "@/components/galaxy-canvas";

import servicesId from "@/data/services/id.json";
import servicesEn from "@/data/services/en.json";
import servicesZh from "@/data/services/zh.json";

/* ══════════════════════════════════════════════════════════
   TYPES
══════════════════════════════════════════════════════════ */
interface Pillar {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  rgb: string;
  variant: "featured" | "standard" | "compact";
}

/* ══════════════════════════════════════════════════════════
   ORBITAL RING
══════════════════════════════════════════════════════════ */
function OrbitalRing({ rgb, size = 60, duration = 5 }: { rgb: string; size?: number; duration?: number }) {
  return (
    <motion.div
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      className="absolute pointer-events-none"
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
        <circle
          cx={size / 2} cy={size / 2} r={size / 2 - 2}
          stroke={`rgba(${rgb},0.65)`}
          strokeWidth="1"
          strokeDasharray={`${size * 0.3} ${size * 0.5}`}
        />
        <circle cx={size / 2} cy="2" r="2.5" fill={`rgba(${rgb},0.9)`} />
      </svg>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   SCAN LINE
══════════════════════════════════════════════════════════ */
function CardScanLine({ rgb }: { rgb: string }) {
  return (
    <motion.div
      className="absolute inset-x-0 h-px pointer-events-none z-10"
      animate={{ top: ["0%", "100%"] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
    >
      <div className="w-full h-full" style={{ background: `linear-gradient(90deg, transparent, rgba(${rgb},0.6), transparent)` }} />
      <div className="w-full h-6 -mt-px" style={{ background: `linear-gradient(180deg, rgba(${rgb},0.07), transparent)` }} />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   GALAXY CARD — dark & light mode aware
══════════════════════════════════════════════════════════ */
function GalaxyCard({ pillar, index, isDark }: { pillar: Pillar; index: number; isDark: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const isFeatured = pillar.variant === "featured";
  const isCompact = pillar.variant === "compact";

  // ── per-mode card styles ──
  const cardBg = isDark
    ? `linear-gradient(135deg, rgba(${pillar.rgb},0.20) 0%, rgba(${pillar.rgb},0.07) 55%, rgba(2,1,8,0.80) 100%)`
    : `linear-gradient(135deg, rgba(${pillar.rgb},0.12) 0%, rgba(${pillar.rgb},0.04) 55%, rgba(255,255,255,0.90) 100%)`;

  const cardBorder = isDark
    ? `rgba(${pillar.rgb},${hovered ? "0.55" : "0.22"})`
    : `rgba(${pillar.rgb},${hovered ? "0.60" : "0.28"})`;

  const cardShadow = hovered
    ? isDark
      ? `0 0 40px rgba(${pillar.rgb},0.25), 0 24px 60px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.08)`
      : `0 0 36px rgba(${pillar.rgb},0.18), 0 20px 50px rgba(${pillar.rgb},0.10), inset 0 1px 0 rgba(255,255,255,0.95)`
    : isDark
      ? `0 4px 24px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.04)`
      : `0 4px 20px rgba(${pillar.rgb},0.08), inset 0 1px 0 rgba(255,255,255,0.90)`;

  const nebulaBg = isDark
    ? `radial-gradient(ellipse 80% 70% at 30% 30%, rgba(${pillar.rgb},${hovered ? "0.20" : "0.10"}) 0%, transparent 70%)`
    : `radial-gradient(ellipse 80% 70% at 30% 30%, rgba(${pillar.rgb},${hovered ? "0.12" : "0.06"}) 0%, transparent 70%)`;

  const titleColor   = isDark ? "#ffffff"                       : "#0f0a1e";
  const subtitleColor = `rgba(${pillar.rgb},${isDark ? "0.80" : "0.70"})`;
  const descColor    = isDark ? "rgba(255,255,255,0.50)"        : "rgba(15,10,30,0.58)";
  const ctaColor     = isDark ? `rgba(${pillar.rgb},0.90)`      : `rgba(${pillar.rgb},0.85)`;
  const badgeBg      = isDark ? `rgba(${pillar.rgb},0.12)`      : `rgba(${pillar.rgb},0.10)`;
  const badgeBorder  = isDark ? `rgba(${pillar.rgb},0.30)`      : `rgba(${pillar.rgb},0.32)`;
  const iconBg       = isDark
    ? `linear-gradient(135deg, rgba(${pillar.rgb},0.30), rgba(${pillar.rgb},0.12))`
    : `linear-gradient(135deg, rgba(${pillar.rgb},0.18), rgba(${pillar.rgb},0.06))`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.94 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.015 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={[
        "relative overflow-hidden rounded-2xl cursor-pointer",
        isFeatured ? "col-span-1 md:col-span-2 row-span-2 min-h-[300px] md:min-h-[360px]"
        : isCompact ? "col-span-1 md:col-span-2 row-span-1 min-h-[130px]"
        : "col-span-1 row-span-2 min-h-[300px] md:min-h-[360px]",
      ].join(" ")}
      style={{
        background: cardBg,
        border: `1px solid ${cardBorder}`,
        boxShadow: cardShadow,
        backdropFilter: isDark ? "blur(10px)" : "blur(16px)",
        transition: "border-color 0.4s, box-shadow 0.4s",
      }}
    >
      {/* Nebula glow */}
      <div className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{ background: nebulaBg }} />

      {/* Scan line */}
      <CardScanLine rgb={pillar.rgb} />

      {/* Corner brackets */}
      {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r",
        "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((cls, i) => (
        <motion.div key={i} className={`absolute w-4 h-4 ${cls}`}
          style={{ borderColor: `rgba(${pillar.rgb},${isDark ? "0.45" : "0.40"})` }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 + i * 0.08 }}
        />
      ))}

      {/* Orbital rings — featured only */}
      {isFeatured && (
        <div className="absolute top-6 right-8 opacity-55">
          <OrbitalRing rgb={pillar.rgb} size={80} duration={8} />
          <div className="absolute" style={{ inset: 10 }}>
            <OrbitalRing rgb={pillar.rgb} size={60} duration={5} />
          </div>
          <motion.div className="absolute rounded-full"
            style={{ width: 8, height: 8, top: 36, left: 36,
              background: `rgba(${pillar.rgb},0.9)`,
              boxShadow: `0 0 16px rgba(${pillar.rgb},0.8)` }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      )}

      {/* Shimmer sweep on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div className="absolute inset-0 pointer-events-none"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)", skewX: "-15deg" }}
          />
        )}
      </AnimatePresence>

      {/* Content */}
      <div className={["relative z-10 flex h-full p-6 md:p-8",
        isCompact ? "flex-row items-center gap-6" : "flex-col justify-between"].join(" ")}>

        <div className={isCompact ? "flex items-center gap-4 flex-1" : "space-y-4"}>
          {/* Icon + badge */}
          <div className={isCompact ? "flex items-center gap-3" : "flex items-center justify-between"}>
            <motion.div className="w-14 h-14 rounded-[1.25rem] flex items-center justify-center flex-shrink-0"
              style={{ background: iconBg, border: `1px solid rgba(${pillar.rgb},0.40)`,
                boxShadow: `0 8px 24px rgba(${pillar.rgb},${isDark ? "0.30" : "0.15"})`,
                color: `rgb(${pillar.rgb})` }}
              whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {getLucideIcon(pillar.id, `rgb(${pillar.rgb})`)}
            </motion.div>

            {!isCompact && (
              <motion.div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase"
                style={{ background: badgeBg, border: `1px solid ${badgeBorder}`,
                  color: subtitleColor }}
                initial={{ opacity: 0, x: 10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 + index * 0.1 }}
              >
                <Sparkles className="w-2.5 h-2.5" />
                {`0${pillar.id}`}
              </motion.div>
            )}
          </div>

          {/* Subtitle */}
          <motion.p className="text-xs font-semibold tracking-wider uppercase"
            style={{ color: subtitleColor }}
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            {pillar.subtitle}
          </motion.p>

          {/* Title */}
          <motion.h3
            className={["font-black leading-tight",
              isFeatured ? "text-2xl md:text-3xl" : isCompact ? "text-base md:text-lg" : "text-xl"].join(" ")}
            style={{ color: titleColor, textShadow: `0 0 40px rgba(${pillar.rgb},${isDark ? "0.40" : "0.20"})` }}
            initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35 + index * 0.1 }}
          >
            {pillar.title}
          </motion.h3>

          {/* Description */}
          {!isCompact && (
            <motion.p className="text-sm leading-relaxed" style={{ color: descColor }}
              initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.45 + index * 0.1 }}
            >
              {pillar.description}
            </motion.p>
          )}
        </div>

        {/* CTA */}
        <motion.a href="#contact"
          className="inline-flex items-center gap-2 text-sm font-semibold"
          style={{ color: ctaColor }}
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55 + index * 0.1 }}
          whileHover={{ x: 4 }}
        >
          <span>{isFeatured ? "Pelajari Lebih Lanjut" : "Selengkapnya"}</span>
          <motion.div className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: `rgba(${pillar.rgb},0.15)`, border: `1px solid rgba(${pillar.rgb},0.32)` }}
            whileHover={{ scale: 1.15, background: `rgba(${pillar.rgb},0.28)` }}
          >
            <ArrowRight className="w-3.5 h-3.5" style={{ color: ctaColor }} />
          </motion.div>
        </motion.a>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
        style={{ background: isDark
          ? "linear-gradient(to top, rgba(2,1,8,0.55), transparent)"
          : "linear-gradient(to top, rgba(255,255,255,0.40), transparent)" }}
      />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   ICON MAPPER
══════════════════════════════════════════════════════════ */
const getLucideIcon = (id: number, color: string) => {
  const props = { size: 28, color, strokeWidth: 1.5 };
  switch (id) {
    case 1: return <BrainCircuit {...props} />;
    case 2: return <GraduationCap {...props} />;
    case 3: return <Network {...props} />;
    case 4: return <Hexagon {...props} />;
    case 5: return <Code2 {...props} />;
    default: return <Sparkles {...props} />;
  }
};

/* ══════════════════════════════════════════════════════════
   MAIN SECTION
══════════════════════════════════════════════════════════ */
export default function ServicesSecond() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { isDarkMode } = useDarkMode();
  const locale = useLocale();
  const t = useTranslations();

  const pillarsMap = { id: servicesId, en: servicesEn, zh: servicesZh };
  const pillars = useMemo(
    () => (pillarsMap[locale as keyof typeof pillarsMap] || servicesEn) as Pillar[],
    [locale],
  )

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 md:px-6 lg:px-8 overflow-hidden transition-colors duration-500"
      style={{
        background: isDarkMode
          ? "radial-gradient(ellipse 90% 70% at 50% 30%, #0d0b2e 0%, #060418 40%, #020108 100%)"
          : "radial-gradient(ellipse 90% 70% at 50% 30%, #ede9fe 0%, #f5f3ff 55%, #faf9ff 100%)",
      }}
    >
      {/* Galaxy star canvas */}
      <GalaxyCanvas isDark={isDarkMode} className={isDarkMode ? "opacity-80" : "opacity-40"} />

      {/* Nebula orbs */}
      <motion.div className="absolute rounded-full pointer-events-none"
        style={{ top: "-5%", right: "10%", width: "45%", height: "55%",
          background: isDarkMode
            ? "radial-gradient(ellipse, rgba(139,92,246,0.14) 0%, transparent 68%)"
            : "radial-gradient(ellipse, rgba(139,92,246,0.10) 0%, transparent 68%)",
          filter: "blur(55px)" }}
        animate={{ scale: [1, 1.07, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div className="absolute rounded-full pointer-events-none"
        style={{ bottom: "5%", left: "0%", width: "40%", height: "50%",
          background: isDarkMode
            ? "radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 68%)"
            : "radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 68%)",
          filter: "blur(45px)" }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Galaxy grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDarkMode
            ? "linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)"
            : "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* ── Header ── */}
        <motion.div className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border backdrop-blur-sm mb-6"
            style={{
              background: isDarkMode ? "rgba(99,102,241,0.10)" : "rgba(99,102,241,0.08)",
              borderColor: isDarkMode ? "rgba(99,102,241,0.30)" : "rgba(99,102,241,0.28)",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1 }}
          >
            <motion.span className="w-1.5 h-1.5 rounded-full"
              style={{ background: isDarkMode ? "#818cf8" : "#6366f1" }}
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <Sparkles className="w-3.5 h-3.5" style={{ color: isDarkMode ? "#a5b4fc" : "#6366f1" }} />
            <span className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: isDarkMode ? "rgba(165,180,252,0.9)" : "#4f46e5" }}
            >
              {t("services.badge") || "Integrated Technology Ecosystem"}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] mb-6"
            style={{ color: isDarkMode ? "#ffffff" : "#0f0a1e" }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            {t("services.title") || "Pilar Utama"}{" "}
            <span style={{
              backgroundImage: isDarkMode
                ? "linear-gradient(135deg, #818cf8 0%, #a78bfa 40%, #f472b6 80%)"
                : "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              {t("services.highlight") || "Kami"}
            </span>
          </motion.h2>

          {/* Divider */}
          <motion.div className="mx-auto h-px w-32 rounded-full mb-6"
            style={{ background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), rgba(99,102,241,0.8), rgba(139,92,246,0.6), transparent)" }}
            initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          />

          <motion.p className="max-w-xl mx-auto text-base md:text-lg leading-relaxed"
            style={{ color: isDarkMode ? "rgba(255,255,255,0.50)" : "rgba(15,10,30,0.58)" }}
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            {t("services.description") || "Lima pilar teknologi terintegrasi yang mendukung pertumbuhan bisnis Anda secara menyeluruh."}
          </motion.p>
        </motion.div>

        {/* ── Bento Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[145px] md:auto-rows-[165px]">
          {pillars.map((pillar, i) => (
            <GalaxyCard key={pillar.id} pillar={pillar} index={i} isDark={isDarkMode} />
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div className="text-center mt-20"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <motion.a href="#contact"
            className="relative inline-flex items-center gap-3 px-9 py-4 rounded-full font-bold text-white text-base overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #7c3aed, #9333ea)",
              boxShadow: isDarkMode
                ? "0 0 40px rgba(99,102,241,0.35), 0 16px 48px rgba(0,0,0,0.4)"
                : "0 0 30px rgba(99,102,241,0.22), 0 12px 36px rgba(99,102,241,0.15)",
            }}
            whileHover={{ scale: 1.04,
              boxShadow: "0 0 60px rgba(99,102,241,0.55), 0 20px 60px rgba(0,0,0,0.3)" }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.div className="absolute inset-0 pointer-events-none"
              initial={{ x: "-100%" }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)" }}
            />
            <Sparkles className="w-4 h-4 opacity-80" />
            <span>{t("services.cta") || "Konsultasikan Kebutuhan Anda"}</span>
            <motion.div className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
              whileHover={{ rotate: 45, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </motion.a>
          <motion.p className="mt-4 text-sm"
            style={{ color: isDarkMode ? "rgba(255,255,255,0.35)" : "rgba(15,10,30,0.45)" }}
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.1 }}
          >
            {t("services.ctaSubtext") || "Tim ahli kami siap membantu transformasi digital bisnis Anda"}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
