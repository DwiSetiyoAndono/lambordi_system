"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { useDarkMode } from "@/contexts/dark-mode-context";
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas";
import { useTranslations } from "next-intl";

interface FaqItem {
  id: string;
  title: string;
  content: string;
}

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

// Data moved to i18n JSON files

// ─── Testimonials Column ───────────────────────────────────────────────────────

const TestimonialsColumn = ({
  items,
  duration = 15,
  className = "",
  isDark,
}: {
  items: Testimonial[];
  duration?: number;
  className?: string;
  isDark: boolean;
}) => (
  <div className={`flex-1 min-w-0 overflow-hidden ${className}`}>
    <motion.div
      animate={{ translateY: "-50%" }}
      transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
      className="flex flex-col gap-4"
    >
      {[...Array(2)].map((_, idx) => (
        <React.Fragment key={idx}>
          {items.map(({ text, image, name, role }, i) => (
            <div
              key={i}
              className="rounded-2xl p-6"
              style={{
                background: isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(255,255,255,0.75)",
                border: isDark
                  ? "1px solid rgba(99,102,241,0.18)"
                  : "1px solid rgba(99,102,241,0.12)",
                backdropFilter: "blur(12px)",
                boxShadow: isDark
                  ? "0 4px 24px rgba(0,0,0,0.35)"
                  : "0 4px 24px rgba(0,0,0,0.06)",
              }}
            >
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: isDark ? "rgba(255,255,255,0.68)" : "#334155" }}
              >
                {text}
              </p>
              <div className="flex items-center gap-2">
                <img src={image} alt={name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p
                    className="text-sm font-semibold leading-tight"
                    style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                  >
                    {name}
                  </p>
                  <p
                    className="text-xs leading-tight"
                    style={{ color: isDark ? "rgba(255,255,255,0.40)" : "#64748b" }}
                  >
                    {role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </React.Fragment>
      ))}
    </motion.div>
  </div>
);

// ─── Main Export ───────────────────────────────────────────────────────────────

export default function Faqtesti() {
  const t = useTranslations("faqTestimonials");
  const faqItems = t.raw("faq.items") as FaqItem[];
  const testimonials = t.raw("testimonials") as Testimonial[];

  const firstColumn = testimonials.slice(0, 3);
  const secondColumn = testimonials.slice(3, 6);
  const thirdColumn = testimonials.slice(6, 9);

  const [openId, setOpenId] = useState<string | null>(null);
  const { isDarkMode } = useDarkMode();

  const toggle = (id: string) => setOpenId(openId === id ? null : id);

  return (
    <section
      className="relative overflow-hidden py-20 px-6"
      style={{
        background: isDarkMode
          ? "radial-gradient(ellipse 90% 80% at 50% 20%, #0d0b2e 0%, #060418 45%, #020108 100%)"
          : "radial-gradient(ellipse 90% 80% at 50% 20%, #f5f3ff 0%, #faf9ff 50%, #ffffff 100%)",
        transition: "background 0.5s",
      }}
    >
      {/* ── GalaxyRoomCanvas ── */}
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
          height: "1px",
          background: isDarkMode
            ? "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.30) 30%, rgba(168,85,247,0.40) 50%, rgba(99,102,241,0.30) 70%, transparent 100%)"
            : "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.25) 25%, rgba(139,92,246,0.35) 50%, rgba(99,102,241,0.25) 75%, transparent 100%)",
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

      {/* ── Readability overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDarkMode
            ? "rgba(2,1,8,0.42)"
            : "rgba(255,255,255,0.45)",
        }}
      />

      {/* ── Konten (z-10) ── */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start">

        {/* Kiri — FAQ */}
        <div className="flex-1 min-w-0">
          <span
            className="inline-block text-xs px-4 py-1 rounded-lg mb-4"
            style={{
              border: isDarkMode
                ? "1px solid rgba(99,102,241,0.30)"
                : "1px solid rgba(99,102,241,0.20)",
              background: isDarkMode
                ? "rgba(99,102,241,0.10)"
                : "rgba(99,102,241,0.06)",
              color: isDarkMode ? "#a5b4fc" : "#4f46e5",
            }}
          >
            {t("faq.badge")}
          </span>
          <h2
            className="text-3xl font-bold tracking-tight mb-2"
            style={{ color: isDarkMode ? "#ffffff" : "#0f0a1e" }}
          >
            {t("faq.title")}
          </h2>
          <p
            className="text-sm mb-8 leading-relaxed"
            style={{ color: isDarkMode ? "rgba(255,255,255,0.45)" : "#64748b" }}
          >
            {t("faq.description")}
          </p>

          <div
            className="border-t"
            style={{ borderColor: isDarkMode ? "rgba(99,102,241,0.15)" : "#f1f5f9" }}
          >
            {faqItems.map(({ id, title, content }) => (
              <div
                key={id}
                className="border-b"
                style={{ borderColor: isDarkMode ? "rgba(99,102,241,0.15)" : "#f1f5f9" }}
              >
                <button
                  onClick={() => toggle(id)}
                  className="flex w-full items-center gap-3 py-4 text-left text-sm font-medium hover:opacity-70 transition-opacity"
                  style={{ color: isDarkMode ? "#ffffff" : "#0f172a" }}
                >
                  <span
                    className="relative w-4 h-4 flex-shrink-0"
                    style={{ color: isDarkMode ? "rgba(165,180,252,0.6)" : "#94a3b8" }}
                  >
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="block w-2.5 h-px bg-current rounded-full" />
                    </span>
                    <span
                      className={`absolute inset-0 flex items-center justify-center transition-all duration-200 ${
                        openId === id ? "opacity-0 rotate-90" : "opacity-100"
                      }`}
                    >
                      <span className="block w-px h-2.5 bg-current rounded-full" />
                    </span>
                  </span>
                  {title}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 text-sm leading-relaxed pl-7 ${
                    openId === id ? "max-h-40 pb-4" : "max-h-0"
                  }`}
                  style={{ color: isDarkMode ? "rgba(255,255,255,0.45)" : "#64748b" }}
                >
                  {content}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kanan — 3 Kolom Testimonial */}
        <div className="flex-[2] min-w-0 flex gap-4 overflow-hidden max-h-[600px] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
          <TestimonialsColumn items={firstColumn}  duration={15} isDark={isDarkMode} />
          <TestimonialsColumn items={secondColumn} duration={20} className="hidden md:flex" isDark={isDarkMode} />
          <TestimonialsColumn items={thirdColumn}  duration={17} className="hidden lg:flex" isDark={isDarkMode} />
        </div>

      </div>
    </section>
  );
}