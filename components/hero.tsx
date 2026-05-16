"use client";

import { ContainerScroll } from "./container-scroll-animation";
import ComponentHero from "./product-spotlight-hero-section";
import { useTranslations } from "next-intl";
import { useDarkMode } from "@/contexts/dark-mode-context";
import { motion } from "framer-motion";

export default function Hero() {
  const t = useTranslations();
  const { isDarkMode } = useDarkMode();

  return (
    <section id="home" className="">
      <ComponentHero />

      {/* ── ContainerScroll — galaxy transition bridge ── */}
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          background: isDarkMode
            ? "linear-gradient(180deg, #020108 0%, #060418 40%, #0a0820 100%)"
            : "linear-gradient(180deg, #faf9ff 0%, #f0eeff 50%, #ede9fe 100%)",
        }}
      >
        {/* Nebula glow top */}
        <div
          className="absolute top-0 inset-x-0 h-64 pointer-events-none"
          style={{
            background: isDarkMode
              ? "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 70%)"
              : "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Warp streak lines */}
        {isDarkMode && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[12, 28, 45, 62, 78, 88].map((top, i) => (
              <motion.div
                key={i}
                className="absolute h-px"
                style={{
                  top: `${top}%`,
                  left: 0,
                  right: 0,
                  background:
                    i % 2 === 0
                      ? "linear-gradient(90deg, transparent, rgba(99,102,241,0.18), transparent)"
                      : "linear-gradient(90deg, transparent, rgba(168,85,247,0.12), transparent)",
                }}
                animate={{ scaleX: [0.6, 1, 0.6], opacity: [0.3, 0.7, 0.3] }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.7,
                }}
              />
            ))}
          </div>
        )}

        <ContainerScroll
          titleComponent={
            <div className="space-y-4">
              {/* Galaxy badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex justify-center"
              >
                <span
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border backdrop-blur-sm"
                  style={{
                    background: isDarkMode
                      ? "rgba(99,102,241,0.12)"
                      : "rgba(99,102,241,0.08)",
                    borderColor: isDarkMode
                      ? "rgba(99,102,241,0.30)"
                      : "rgba(99,102,241,0.22)",
                    color: isDarkMode ? "#a5b4fc" : "#4f46e5",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{
                      background: isDarkMode ? "#818cf8" : "#6366f1",
                    }}
                  />
                  {t("hero.scroll.title1")}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl md:text-[5.5rem] font-black mt-1 leading-none tracking-tighter text-center"
                style={{ color: isDarkMode ? "#ffffff" : "#0f0a1e" }}
              >
                <span
                  style={{
                    backgroundImage: isDarkMode
                      ? "linear-gradient(135deg, #818cf8 0%, #a78bfa 40%, #f472b6 80%, #818cf8 100%)"
                      : "linear-gradient(135deg, #4f46e5 0%, #7c3aed 40%, #db2777 80%, #4f46e5 100%)",
                    backgroundSize: "200% auto",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "galaxyShift 5s linear infinite",
                  }}
                >
                  {t("hero.scroll.title2")}
                </span>
              </motion.h2>
            </div>
          }
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="mx-auto h-full w-full object-cover object-left-top"
            style={{
              borderRadius: "1rem",
              boxShadow: isDarkMode
                ? "0 0 80px rgba(99,102,241,0.25), 0 40px 100px rgba(0,0,0,0.6)"
                : "0 0 60px rgba(99,102,241,0.12), 0 30px 80px rgba(0,0,0,0.15)",
            }}
          >
            <source
              src="https://fg9mvunipkbi5sij.public.blob.vercel-storage.com/video/CA26_HeroDekstop.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </ContainerScroll>

        {/* Galaxy shift keyframes */}
        <style>{`
          @keyframes galaxyShift {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}</style>
      </div>
    </section>
  );
}
