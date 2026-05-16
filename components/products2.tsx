"use client"

import { 
  Bot, 
  GraduationCap, 
  Share2, 
  ShieldCheck, 
  Code2,
  Palette 
} from "lucide-react"
import { motion } from "framer-motion"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import { ExpandingCards } from "./expanding-cards"
import { useLocale, useTranslations } from "next-intl"
import servicesId from "@/data/services/id.json";
import servicesEn from "@/data/services/en.json";
import servicesZh from "@/data/services/zh.json";
import { useMemo } from "react"
import React from "react"

interface Pillar {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  rgb: string;
  variant: "featured" | "standard" | "compact";
}

// Static meta (images + icons) — only translatable parts come from JSON
const PRODUCT_META: Record<string, { imgSrc: string; icon: React.ReactNode; linkHref: string }> = {
  "smart-business": {
    imgSrc: "/images/services/smart.webp",
    icon: <Bot size={24} />,
    linkHref: "#contact",
  },
  "academic-transformation": {
    imgSrc: "/images/services/academy.webp",
    icon: <GraduationCap size={24} />,
    linkHref: "#contact",
  },
  "social-media": {
    imgSrc: "/images/services/social.webp",
    icon: <Share2 size={24} />,
    linkHref: "#contact",
  },
  "creative-studio": {
    imgSrc: "/images/services/design.webp",
    icon: <Palette size={24} />,
    linkHref: "#contact",
  },
  "blockchain-solution": {
    imgSrc: "/images/services/blockchain.webp",
    icon: <ShieldCheck size={24} />,
    linkHref: "#contact",
  },
  "software-development": {
    imgSrc: "/images/services/software.webp",
    icon: <Code2 size={24} />,
    linkHref: "#contact",
  },
}

export default function ProductsDemo() {
  const { isDarkMode } = useDarkMode()
  const locale = useLocale();
  const t = useTranslations();
  const tProducts = useTranslations("products2");

  const pillarsMap = { id: servicesId, en: servicesEn, zh: servicesZh };
  const pillars = useMemo(
    () => (pillarsMap[locale as keyof typeof pillarsMap] || servicesEn) as Pillar[],
    [locale],
  );

  // Build products array from i18n JSON + static meta
  const products = useMemo(() => {
    const items = tProducts.raw("items") as { id: string; title: string; description: string }[];
    return items.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      ...(PRODUCT_META[item.id] ?? {
        imgSrc: "",
        icon: null,
        linkHref: "#contact",
      }),
    }));
  }, [locale]);

  return (
    <section
      className="relative w-full overflow-hidden"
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

      {/* ── Konten (z-10 agar di atas semua layer bg) ── */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center space-y-8 p-4 md:p-8 py-16 md:py-24">
        
        {/* Header */}
        <div className="text-center max-w-3xl">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-5xl"
            style={{ color: isDarkMode ? "#ffffff" : "#0f0a1e" }}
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
          </h2>
          <p
            className="mt-4 text-lg"
            style={{ color: isDarkMode ? "rgba(255,255,255,0.50)" : "rgba(15,10,30,0.58)" }}
          >
           {t("services.description")}
          </p>
        </div>

        {/* Cards */}
        <div className="w-full max-w-6xl mx-auto">
          <ExpandingCards
            items={products} 
            defaultActiveIndex={0} 
          />
        </div>
      </div>
    </section>
  )
}