"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Network, ArrowRight, Check, Zap, Shield, BarChart3, Globe2, ChevronLeft, Instagram, Share2, TrendingUp, MessageSquare } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import Link from "next/link"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function SocialMediaPage() {
  const t = useTranslations("servicesPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const rawPillars = t.raw("pillars") as any[]
  const pillar = rawPillars?.find((p: any) => p.id === 3) // Social Media ID

  if (!mounted || !pillar) return null

  const stats = [
    { label: "Engagement", value: "+300%", icon: TrendingUp },
    { label: "Reach", value: "2M+", icon: Globe2 },
    { label: "Post/Month", value: "500+", icon: Share2 },
    { label: "Sentiment", value: "92%", icon: MessageSquare },
  ]

  const channels = [
    { name: "Instagram", color: "#E1306C" },
    { name: "TikTok", color: "#000000" },
    { name: "Twitter", color: "#1DA1F2" },
    { name: "LinkedIn", color: "#0A66C2" },
  ]

  return (
    <>
      <Header />
      <main className="relative overflow-hidden min-h-screen">
        <div
          className="fixed inset-0 -z-20 transition-colors duration-500"
          style={{
            background: isDarkMode
              ? `radial-gradient(ellipse 90% 80% at 50% 20%, ${pillar.color}15 0%, #060418 45%, #020108 100%)`
              : `radial-gradient(ellipse 90% 80% at 50% 20%, ${pillar.color}10 0%, #faf9ff 50%, #ffffff 100%)`,
          }}
        />
        
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <GalaxyRoomCanvas isDark={isDarkMode} className="opacity-80" mouseParallax={true} />
        </div>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 md:px-10 lg:px-16 z-10">
          <div className="max-w-7xl mx-auto">
            <Link 
              href={`/${locale}/services`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/50 hover:text-foreground transition-colors mb-12 group"
            >
              <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-1" />
              Back to Services
            </Link>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                     style={{ 
                       background: `${pillar.color}15`, 
                       border: `1px solid ${pillar.color}30`,
                       color: pillar.color 
                     }}>
                  <Network size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">{pillar.subtitle}</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 leading-tight">
                  {pillar.title}
                </h1>
                
                <p className="text-xl text-foreground/70 leading-relaxed mb-10 max-w-xl">
                  {pillar.fullDescription}
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="px-8 py-4 rounded-full font-bold text-white shadow-2xl transition-all hover:scale-105 active:scale-95"
                    style={{ 
                      backgroundColor: pillar.color,
                      boxShadow: `0 10px 40px -10px ${pillar.color}`
                    }}
                  >
                    Boost Your Brand
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative flex items-center justify-center"
              >
                {/* Social Media Visual */}
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                   {channels.map((ch, i) => (
                     <motion.div 
                       key={i}
                       animate={{ y: [0, i % 2 === 0 ? -10 : 10, 0] }}
                       transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                       className="aspect-square rounded-[2rem] border border-white/10 backdrop-blur-3xl bg-white/5 flex flex-col items-center justify-center p-6"
                     >
                        <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">{ch.name}</div>
                        <div className="h-1 w-12 bg-white/10 rounded-full mb-4" />
                        <div className="h-20 w-20 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                           <Share2 size={32} style={{ color: ch.color }} />
                        </div>
                     </motion.div>
                   ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Engagement Row */}
        <section className="py-24 z-10 relative bg-foreground/[0.02]">
           <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold mb-16">Engagement Metrics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="p-10 rounded-[3rem] border border-foreground/[0.05] bg-foreground/[0.02] backdrop-blur-xl"
                  >
                    <stat.icon className="mx-auto mb-4" size={32} style={{ color: pillar.color }} />
                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-foreground/40">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
           </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
