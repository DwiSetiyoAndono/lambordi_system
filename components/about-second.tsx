"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { useDarkMode } from "@/contexts/dark-mode-context";
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas";
import { FocusRail } from "@/components/focus-rail";

import companiesId from "@/data/companies/id.json";
import companiesEn from "@/data/companies/en.json";
import companiesZh from "@/data/companies/zh.json";

/* ═══════════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════════ */
interface Company {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  image: string;
  accent: "indigo" | "purple" | "pink";
  index: string;
  icon: string;
}

const ACCENTS = {
  indigo: { hex: "#818cf8", hexLight: "#4f46e5", rgb: "99,102,241" },
  purple: { hex: "#a78bfa", hexLight: "#7c3aed", rgb: "168,85,247" },
  pink:   { hex: "#f472b6", hexLight: "#db2777", rgb: "236,72,153" },
};

/* ═══════════════════════════════════════════════════════════════════
   COMPANY CARD — galaxy themed
═══════════════════════════════════════════════════════════════════ */
function CompanyCard({
  company,
  index,
  isInView,
  isDark,
}: {
  company: Company;
  index: number;
  isInView: boolean;
  isDark: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const acc = ACCENTS[company.accent] || ACCENTS.indigo;
  const accentHex  = isDark ? acc.hex      : acc.hexLight;
  const accentRgb  = acc.rgb;

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.15 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.012 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col overflow-hidden rounded-2xl cursor-pointer"
      style={{
        background: isDark
          ? `linear-gradient(145deg, rgba(${accentRgb},0.16) 0%, rgba(${accentRgb},0.05) 50%, rgba(2,1,8,0.80) 100%)`
          : `linear-gradient(145deg, rgba(${accentRgb},0.10) 0%, rgba(${accentRgb},0.03) 50%, rgba(255,255,255,0.92) 100%)`,
        border: `1px solid rgba(${accentRgb},${hovered ? (isDark ? "0.50" : "0.45") : (isDark ? "0.20" : "0.22")})`,
        boxShadow: hovered
          ? `0 0 40px rgba(${accentRgb},${isDark ? "0.22" : "0.14"}), 0 24px 60px rgba(0,0,0,${isDark ? "0.45" : "0.10"}), inset 0 1px 0 rgba(255,255,255,${isDark ? "0.06" : "0.90"})`
          : `0 4px 24px rgba(0,0,0,${isDark ? "0.35" : "0.07"}), inset 0 1px 0 rgba(255,255,255,${isDark ? "0.04" : "0.80"})`,
        backdropFilter: "blur(16px)",
        transition: "border-color 0.4s, box-shadow 0.4s",
      }}
    >
      {/* Top accent line */}
      <motion.div
        className="absolute top-0 inset-x-0 h-px"
        animate={{ opacity: hovered ? 1 : 0.4 }}
        transition={{ duration: 0.4 }}
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${accentRgb},0.7), transparent)`,
        }}
      />

      {/* Scan line on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute inset-x-0 h-px pointer-events-none z-10"
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: "linear" }}
            style={{
              background: `linear-gradient(90deg, transparent, rgba(${accentRgb},0.55), transparent)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Radial glow on hover */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(${accentRgb},${isDark ? "0.15" : "0.08"}), transparent)`,
        }}
      />

      {/* Shimmer sweep */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)"
            : "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.50) 50%, transparent 60%)",
          transform: hovered ? "translateX(200%)" : "translateX(-100%)",
          transition: "transform 0.85s ease",
        }}
      />

      {/* Corner brackets */}
      {["top-0 left-0 border-t border-l","top-0 right-0 border-t border-r",
        "bottom-0 left-0 border-b border-l","bottom-0 right-0 border-b border-r"].map((cls, i) => (
        <motion.div key={i} className={`absolute w-4 h-4 ${cls}`}
          style={{ borderColor: `rgba(${accentRgb},${isDark ? "0.40" : "0.35"})` }}
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 + index * 0.1 + i * 0.06 }}
        />
      ))}

      {/* Card Content */}
      <div className="relative z-10 p-7 flex flex-col h-full gap-5">
        {/* Top Row: Icon + Tag */}
        <div className="flex items-center justify-between">
          <motion.div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
            style={{
              background: `linear-gradient(135deg, rgba(${accentRgb},${isDark ? "0.25" : "0.14"}), rgba(${accentRgb},${isDark ? "0.08" : "0.04"}))`,
              border: `1px solid rgba(${accentRgb},${isDark ? "0.30" : "0.25"})`,
              boxShadow: `0 0 20px rgba(${accentRgb},${isDark ? "0.18" : "0.10"})`,
            }}
            whileHover={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 0.4 }}
          >
            {company.icon}
          </motion.div>

          <span
            className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{
              background: `rgba(${accentRgb},${isDark ? "0.10" : "0.08"})`,
              border: `1px solid rgba(${accentRgb},${isDark ? "0.25" : "0.22"})`,
              color: accentHex,
            }}
          >
            {company.tag}
          </span>
        </div>

        {/* Image */}
        <div className="relative w-full h-36 rounded-xl overflow-hidden">
          <div
            className="absolute inset-0 z-10"
            style={{
              background: `linear-gradient(135deg, rgba(${accentRgb},0.18), transparent 60%)`,
            }}
          />
          {/* Scan overlay on image */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute inset-x-0 h-0.5 z-20 pointer-events-none"
                initial={{ top: "0%" }}
                animate={{ top: "100%" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease: "linear" }}
                style={{ background: `linear-gradient(90deg, transparent, rgba(${accentRgb},0.8), transparent)` }}
              />
            )}
          </AnimatePresence>
          <Image
            src={company.image}
            alt={company.title}
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        {/* Divider */}
        <div
          className="h-px w-full"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(${accentRgb},${isDark ? "0.30" : "0.20"}), transparent)`,
          }}
        />

        {/* Title + Subtitle */}
        <div>
          <h3
            className="text-xl font-bold tracking-tight leading-tight"
            style={{
              color: isDark ? "#ffffff" : "#0f0a1e",
              textShadow: isDark ? `0 0 30px rgba(${accentRgb},0.25)` : "none",
            }}
          >
            {company.title}
          </h3>
          <p className="text-sm font-semibold mt-0.5 tracking-wide" style={{ color: accentHex }}>
            {company.subtitle}
          </p>
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed flex-1"
          style={{ color: isDark ? "rgba(255,255,255,0.50)" : "rgba(15,10,30,0.58)" }}
        >
          {company.description}
        </p>

        {/* Bottom CTA */}
        <motion.div
          className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase"
          animate={{ opacity: hovered ? 1 : 0, x: hovered ? 4 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ color: accentHex }}
        >
          <span>Explore</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M8 3l5 4-5 4" stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-16 pointer-events-none"
        style={{
          background: isDark
            ? `linear-gradient(to top, rgba(2,1,8,0.50), transparent)`
            : `linear-gradient(to top, rgba(255,255,255,0.35), transparent)`,
        }}
      />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN SECTION
═══════════════════════════════════════════════════════════════════ */
export default function AboutSecond() {
  const trans = useTranslations();
  const locale = useLocale();
  const { isDarkMode } = useDarkMode();

  const companiesMap = { id: companiesId, en: companiesEn, zh: companiesZh };
  const companies: Company[] = useMemo(
    () => (companiesMap[locale as keyof typeof companiesMap] || companiesId) as Company[],
    [locale],
  );

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });

  const header = useMemo(() => ({
    eyebrow:     trans("about.eyebrow")     || "EKOSISTEM",
    title:       trans("about.title")       || "JELAJAHI",
    highlight:   trans("about.highlight")   || "EKOSISTEM LAMBORDI",
    description: trans("about.description") || "Layanan teknologi kami yang saling terhubung, dirancang untuk satu tujuan — pertumbuhan bisnis Anda.",
    footer:      trans("about.footer")      || "Lambordi Group",
  }), [trans]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden transition-colors duration-500"
      style={{
        background: isDarkMode
          ? "radial-gradient(ellipse 90% 80% at 50% 20%, #0d0b2e 0%, #060418 45%, #020108 100%)"
          : "radial-gradient(ellipse 90% 80% at 50% 20%, #f5f3ff 0%, #faf9ff 50%, #ffffff 100%)",
      }}
    >
      {/* ── Immersive Galaxy Room Canvas (3D warp stars + parallax + nebulae) ── */}
      <GalaxyRoomCanvas isDark={isDarkMode} className="opacity-100" mouseParallax={true} />

      {/* ── Rotating aurora conic rings ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "50%", left: "50%",
          width: "160%", height: "160%",
          marginLeft: "-80%", marginTop: "-80%",
          borderRadius: "50%",
          background: isDarkMode
            ? "conic-gradient(from 0deg, transparent 0%, rgba(99,102,241,0.07) 18%, transparent 36%, rgba(168,85,247,0.08) 55%, transparent 72%, rgba(236,72,153,0.05) 90%, transparent 100%)"
            : "conic-gradient(from 0deg, transparent 0%, rgba(99,102,241,0.06) 18%, transparent 36%, rgba(139,92,246,0.07) 55%, transparent 72%, rgba(168,85,247,0.05) 90%, transparent 100%)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "50%", left: "50%",
          width: "110%", height: "110%",
          marginLeft: "-55%", marginTop: "-55%",
          borderRadius: "50%",
          background: isDarkMode
            ? "conic-gradient(from 90deg, transparent 0%, rgba(59,130,246,0.06) 25%, transparent 50%, rgba(99,102,241,0.07) 75%, transparent 100%)"
            : "conic-gradient(from 90deg, transparent 0%, rgba(99,102,241,0.05) 25%, transparent 50%, rgba(139,92,246,0.06) 75%, transparent 100%)",
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* ── Horizontal galaxy scan beam ── */}
      <motion.div
        className="absolute inset-x-0 pointer-events-none"
        style={{
          height: isDarkMode ? "1px" : "1px",
          background: isDarkMode
            ? "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.30) 30%, rgba(168,85,247,0.40) 50%, rgba(99,102,241,0.30) 70%, transparent 100%)"
            : "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.25) 25%, rgba(139,92,246,0.35) 50%, rgba(99,102,241,0.25) 75%, transparent 100%)",
          boxShadow: isDarkMode ? "none" : "none",
        }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
      />

      {/* ── Galaxy grid overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDarkMode
            ? "linear-gradient(rgba(99,102,241,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.035) 1px, transparent 1px)"
            : "linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Readability overlay — white-ish in light mode to keep it clean ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDarkMode
            ? "rgba(2,1,8,0.42)"
            : "rgba(255,255,255,0.45)",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">

        {/* ── Section Header ── */}
        <div className="mb-20 text-center md:text-left">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 justify-center md:justify-start mb-6"
          >
            <motion.div
              className="h-px"
              style={{ background: isDarkMode ? "rgba(99,102,241,0.6)" : "rgba(79,70,229,0.45)", width: 32 }}
              animate={{ scaleX: [0.6, 1.2, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border"
              style={{
                background: isDarkMode ? "rgba(99,102,241,0.10)" : "rgba(99,102,241,0.07)",
                borderColor: isDarkMode ? "rgba(99,102,241,0.30)" : "rgba(99,102,241,0.25)",
              }}
            >
              <motion.span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: isDarkMode ? "#818cf8" : "#6366f1" }}
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              <span
                className="uppercase tracking-[3px] text-xs font-bold"
                style={{ color: isDarkMode ? "#a5b4fc" : "#4f46e5" }}
              >
                {header.eyebrow}
              </span>
            </motion.div>
            <motion.div
              className="h-px"
              style={{ background: isDarkMode ? "rgba(99,102,241,0.6)" : "rgba(79,70,229,0.45)", width: 32 }}
              animate={{ scaleX: [0.6, 1.2, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95]"
            style={{ color: isDarkMode ? "#ffffff" : "#0f0a1e" }}
          >
            {header.title}{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: isDarkMode
                  ? "linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #f472b6 100%)"
                  : "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)",
              }}
            >
              {header.highlight}
            </span>
          </motion.h2>

          {/* Divider */}
          <motion.div
            className="my-6 h-px rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), rgba(99,102,241,0.7), rgba(139,92,246,0.5), transparent)",
              maxWidth: 200,
            }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-base md:text-lg max-w-xl mx-auto md:mx-0 leading-relaxed"
            style={{ color: isDarkMode ? "rgba(255,255,255,0.50)" : "rgba(15,10,30,0.58)" }}
          >
            {header.description}
          </motion.p>
        </div>

        {/* ── Focus Rail ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12"
        >
          <FocusRail
            items={companies.map((company) => ({
              id: company.id,
              title: company.title,
              description: company.description,
              imageSrc: company.image,
              meta: company.tag,
            }))}
            isDark={isDarkMode}
          />
        </motion.div>

        {/* ── Footer Divider ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-20 flex items-center gap-4"
        >
          <div
            className="h-px flex-1"
            style={{
              background: isDarkMode
                ? "linear-gradient(90deg, transparent, rgba(99,102,241,0.28), transparent)"
                : "linear-gradient(90deg, transparent, rgba(79,70,229,0.22), transparent)",
            }}
          />
          <span
            className="text-[10px] tracking-[4px] uppercase font-semibold"
            style={{ color: isDarkMode ? "rgba(255,255,255,0.35)" : "rgba(15,10,30,0.45)" }}
          >
            {header.footer}
          </span>
          <div
            className="h-px flex-1"
            style={{
              background: isDarkMode
                ? "linear-gradient(90deg, transparent, rgba(99,102,241,0.28), transparent)"
                : "linear-gradient(90deg, transparent, rgba(79,70,229,0.22), transparent)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
