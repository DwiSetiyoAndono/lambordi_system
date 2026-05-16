"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useDarkMode } from "@/contexts/dark-mode-context";
import { useTranslations } from "next-intl";
import GalaxyRoomCanvas from "./galaxy-room-canvas";
import CtaSection from "./cta-section";

const ICONS_ROW1 = [
  "https://cdn-icons-png.flaticon.com/512/5968/5968854.png",
  "https://cdn-icons-png.flaticon.com/512/732/732221.png",
  "https://cdn-icons-png.flaticon.com/512/733/733609.png",
  "https://cdn-icons-png.flaticon.com/512/732/732084.png",
  "https://cdn-icons-png.flaticon.com/512/733/733585.png",
  "https://cdn-icons-png.flaticon.com/512/281/281763.png",
  "https://cdn-icons-png.flaticon.com/512/888/888879.png",
];

const ICONS_ROW2 = [
  "https://cdn-icons-png.flaticon.com/512/174/174857.png",
  "https://cdn-icons-png.flaticon.com/512/906/906324.png",
  "https://cdn-icons-png.flaticon.com/512/888/888841.png",
  "https://cdn-icons-png.flaticon.com/512/5968/5968875.png",
  "https://cdn-icons-png.flaticon.com/512/906/906361.png",
  "https://cdn-icons-png.flaticon.com/512/732/732190.png",
  "https://cdn-icons-png.flaticon.com/512/888/888847.png",
];

const repeatedIcons = (icons: string[], repeat = 4) => Array.from({ length: repeat }).flatMap(() => icons);

export default function ClientIntegration() {
  const { isDarkMode } = useDarkMode();
  const t = useTranslations("client");

  return (
    <section className={cn(
      "relative py-24 overflow-hidden z-10",
      isDarkMode ? "bg-[#050308]" : "bg-white"
    )}>
       <GalaxyRoomCanvas isDark={isDarkMode} className="opacity-100" mouseParallax={true} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03)_1px,transparent_1px)] [background-size:32px_32px]" />


      <div className="relative max-w-7xl mx-auto px-6">
      <CtaSection />
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 mb-4 text-[10px] font-bold uppercase tracking-widest rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-500"
          >
            {t("eyebrow")}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl font-bold tracking-tight mb-4"
          >
            {t("title")}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-foreground/50 max-w-lg mx-auto"
          >
            {t("description")}
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className="relative mt-12 space-y-8">
          {/* Row 1 - Scrolling Left */}
          <div className="flex overflow-hidden relative group">
            <motion.div 
              className="flex gap-8 whitespace-nowrap"
              animate={{ x: [0, -1000] }}
              transition={{ 
                duration: 40, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {repeatedIcons(ICONS_ROW1, 8).map((src, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "h-14 w-14 flex-shrink-0 rounded-2xl border flex items-center justify-center transition-all duration-300 hover:scale-110",
                    isDarkMode 
                      ? "bg-white/5 border-white/10 hover:border-indigo-500/50" 
                      : "bg-slate-50 border-slate-200 hover:border-indigo-500/50"
                  )}
                >
                  <img src={src} alt="tool icon" className="h-7 w-7 object-contain filter transition-all duration-500 group-hover:opacity-100" />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 - Scrolling Right */}
          <div className="flex overflow-hidden relative group">
            <motion.div 
              className="flex gap-8 whitespace-nowrap"
              animate={{ x: [-1000, 0] }}
              transition={{ 
                duration: 45, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {repeatedIcons(ICONS_ROW2, 8).map((src, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "h-14 w-14 flex-shrink-0 rounded-2xl border flex items-center justify-center transition-all duration-300 hover:scale-110",
                    isDarkMode 
                      ? "bg-white/5 border-white/10 hover:border-indigo-500/50" 
                      : "bg-slate-50 border-slate-200 hover:border-indigo-500/50"
                  )}
                >
                  <img src={src} alt="tool icon" className="h-7 w-7 object-contain filter transition-all duration-500 group-hover:opacity-100" />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Side Gradients */}
          {/* <div className={cn(
            "absolute left-0 top-0 h-full w-32 z-10 pointer-events-none",
            isDarkMode ? "bg-gradient-to-r from-[#050308] to-transparent" : "bg-gradient-to-r from-white to-transparent"
          )} />
          <div className={cn(
            "absolute right-0 top-0 h-full w-32 z-10 pointer-events-none",
            isDarkMode ? "bg-gradient-to-l from-[#050308] to-transparent" : "bg-gradient-to-l from-white to-transparent"
          )} /> */}
        </div>
      </div>
    </section>
  );
}
