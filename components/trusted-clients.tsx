"use client"

import { useTranslations } from "next-intl"
import { FloatingElements } from "./floating-elements"
import Image from "next/image"
import { motion } from "framer-motion"
import { useDarkMode } from "@/contexts/dark-mode-context"
import { cn } from "@/lib/utils"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"

const clients = [
  {
    name: "Google",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
  },
  {
    name: "Microsoft",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg",
  },
  {
    name: "Apple",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
  },
  {
    name: "Meta",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png",
  },
  {
    name: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    name: "Netflix",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  },
  {
    name: "Discord",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/discordjs/discordjs-original.svg",
  },
  {
    name: "Slack",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg",
  },
];

export default function TrustedClients() {
  const t = useTranslations("trustedClients")
  const { isDarkMode } = useDarkMode()

  return (
    <section 
      className="py-32 relative overflow-hidden"
      style={{
        background: isDarkMode
          ? "radial-gradient(ellipse 90% 80% at 50% 50%, #0d0b2e 0%, #060418 45%, #020108 100%)"
          : "radial-gradient(ellipse 90% 80% at 50% 50%, #f5f3ff 0%, #faf9ff 50%, #ffffff 100%)",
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
            ? "rgba(2,1,8,0.22)"
            : "rgba(255,255,255,0.25)",
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4"
          >
            <h2 className={cn(
              "text-4xl md:text-6xl font-black tracking-tight",
              isDarkMode ? "text-white" : "text-slate-900"
            )}>
              {t("title")}
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={cn(
              "text-lg max-w-2xl mx-auto mt-6 font-medium",
              isDarkMode ? "text-slate-400" : "text-slate-600"
            )}
          >
            {t("description")}
          </motion.p>
        </div>

        <FloatingElements
          className="max-w-7xl mx-auto"
          gridClassName="grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10"
          animationConfig={{
            maxDistance: 30,
            duration: 4000,
          }}
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className={cn(
                "group relative flex items-center justify-center w-full aspect-[16/10] rounded-[2rem] border transition-all duration-700",
                isDarkMode 
                  ? "bg-white/[0.03] border-white/10 hover:border-accent/50 hover:bg-white/[0.08]" 
                  : "bg-black/[0.02] border-black/5 hover:border-accent/30 hover:bg-black/[0.05]",
                "backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/5"
              )}
            >
              {/* Internal Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <Image
                src={client.logo}
                alt={client.name}
                width={120}
                height={40}
                className={cn(
                  "transition-all duration-700 ease-out transform group-hover:scale-110",
                  isDarkMode 
                    ? "opacity-30 grayscale invert group-hover:opacity-100 group-hover:grayscale-0 group-hover:invert-0" 
                    : "opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0"
                )}
              />
              
              {/* Outer Glow */}
              <div className="absolute -inset-[1px] bg-accent/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-700 -z-10" />
            </motion.div>
          ))}
        </FloatingElements>
      </div>
    </section>
  )
}

