"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useDarkMode } from "@/contexts/dark-mode-context";
import { cn } from "@/lib/utils";
import GalaxyCanvas from "./galaxy-canvas";
import Image from "next/image";

const AI_LOGOS = [
  "/hero/claude.webp",
  "/hero/gemini.webp",
  "/hero/gpt.webp",
  "/hero/grok.webp",
  "/hero/perplexity.webp",
  "/hero/deepseek.webp",
];

function LogoPatternBackground({ isDark }: { isDark: boolean }) {
  const positions = [
    { left: "5%", top: "10%", delay: 0 },
    { left: "25%", top: "80%", delay: 2 },
    { left: "45%", top: "15%", delay: 1 },
    { left: "65%", top: "80%", delay: 3 },
    { left: "85%", top: "20%", delay: 1.5 },
    { left: "12%", top: "50%", delay: 2.5 },
    { left: "88%", top: "60%", delay: 0.5 },
    { left: "50%", top: "65%", delay: 4 },
    { left: "75%", top: "35%", delay: 1.2 },
    { left: "30%", top: "40%", delay: 3.5 },
    { left: "10%", top: "80%", delay: 1.8 },
    { left: "80%", top: "10%", delay: 2.2 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.15]">
      {positions.map((pos, i) => {
        const logo = AI_LOGOS[i % AI_LOGOS.length];
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: pos.left, top: pos.top }}
            animate={{
              y: ["-15px", "15px", "-15px"],
              rotate: [-5, 5, -5],
            }}
            transition={{
              duration: 8 + (i % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: pos.delay,
            }}
          >
            <Image 
              src={logo} 
              alt="AI Logo" 
              width={64} 
              height={64} 
              className={cn("w-12 h-12 md:w-16 md:h-16 object-contain", !isDark && "invert opacity-60")} 
              unoptimized 
            />
          </motion.div>
        );
      })}
    </div>
  );
}

export default function CtaSection() {
  const t = useTranslations("homeCta");
  const { isDarkMode } = useDarkMode();

  return (
    <section className="py-24 relative z-10 overflow-hidden">
      {/* Dynamic Background Glows for the whole section */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className={cn(
          "absolute top-1/4 left-1/4 w-[50%] h-[50%] rounded-full blur-[120px] opacity-20",
          isDarkMode ? "bg-blue-600" : "bg-blue-200"
        )} />
        <div className={cn(
          "absolute bottom-1/4 right-1/4 w-[50%] h-[50%] rounded-full blur-[120px] opacity-20",
          isDarkMode ? "bg-purple-600" : "bg-purple-200"
        )} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "relative overflow-hidden rounded-[3rem] border transition-all duration-700",
          isDarkMode 
            ? "bg-[#0a0a1f]/60 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
            : "bg-white/70 border-white/40 shadow-[0_20px_50px_rgba(31,38,135,0.1)]",
          "backdrop-blur-3xl"
        )}
      >
        {/* Integrated Galaxy Canvas inside the card */}
        <div className="absolute inset-0 -z-10">
          <GalaxyCanvas isDark={isDarkMode} className={isDarkMode ? "opacity-100" : "opacity-60"} />
          
          {/* Background AI Logos Pattern */}
          <LogoPatternBackground isDark={isDarkMode} />
          
          {/* Internal Glows to boost color saturation */}
          <div className={cn(
            "absolute -top-[20%] -left-[10%] w-[60%] h-[100%] rounded-full blur-[100px] opacity-40",
            isDarkMode ? "bg-indigo-900/40" : "bg-indigo-300/30"
          )} />
          <div className={cn(
            "absolute -bottom-[20%] -right-[10%] w-[60%] h-[100%] rounded-full blur-[100px] opacity-40",
            isDarkMode ? "bg-purple-900/40" : "bg-purple-300/30"
          )} />
          
          {/* Vignette effect */}
          <div className={cn(
            "absolute inset-0",
            isDarkMode 
              ? "bg-gradient-to-b from-transparent via-transparent to-[#050510]/60" 
              : "bg-gradient-to-b from-transparent via-transparent to-white/20"
          )} />
        </div>

        {/* Content Container */}
        <div className="relative z-10 py-16 md:py-24 px-8 md:px-16 lg:px-24 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className={cn(
              "p-4 rounded-2xl mb-8 backdrop-blur-2xl border shadow-xl",
              isDarkMode ? "bg-white/10 border-white/20" : "bg-indigo-500/10 border-indigo-500/20"
            )}
          >
            <Sparkles className={cn("w-8 h-8", isDarkMode ? "text-indigo-400" : "text-indigo-600")} />
          </motion.div>

          <h2 className={cn(
            "text-3xl md:text-5xl lg:text-7xl font-black mb-6 tracking-tight uppercase leading-none",
            isDarkMode ? "text-white" : "text-slate-950"
          )}>
            <span className="bg-clip-text text-transparent" style={{
                backgroundImage: isDarkMode
                  ? "linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #f472b6 100%)"
                  : "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)",
              }}>
              {t("title")}
            </span>
          </h2>

          <p className={cn(
            "text-base md:text-xl max-w-3xl mb-12 font-semibold leading-relaxed",
            isDarkMode ? "text-indigo-100/70" : "text-slate-700"
          )}>
            {t("description")}
          </p>

          <Link
            href="#contact"
            className={cn(
              "group relative inline-flex items-center gap-3 rounded-full px-10 py-5 text-base md:text-lg font-black transition-all hover:scale-105 active:scale-95 overflow-hidden",
              isDarkMode 
                ? "bg-white text-indigo-950 shadow-[0_0_40px_rgba(99,102,241,0.4)]" 
                : "bg-indigo-600 text-white shadow-[0_15px_30px_rgba(79,70,229,0.4)]"
            )}
          >
            <span className="relative z-10">{t("button")}</span>
            <ArrowUpRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            
            {/* Button Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
