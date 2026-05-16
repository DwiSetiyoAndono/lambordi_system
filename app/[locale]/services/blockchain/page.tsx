"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Hexagon, ArrowRight, Check, Zap, Shield, BarChart3, Globe2, ChevronLeft, Link as LinkIcon, Lock, Cpu, Server } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import Link from "next/link"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function BlockchainPage() {
  const t = useTranslations("servicesPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const rawPillars = t.raw("pillars") as any[]
  const pillar = rawPillars?.find((p: any) => p.id === 4) // Blockchain ID

  if (!mounted || !pillar) return null

  const stats = [
    { label: "Uptime", value: "100%", icon: Server },
    { label: "Security", value: "Grade-A", icon: Shield },
    { label: "Nodes", value: "500+", icon: Cpu },
    { label: "Tx Speed", value: "<1s", icon: Zap },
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
                  <Hexagon size={16} />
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
                    Build Securely
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative flex items-center justify-center"
              >
                {/* Blockchain Visual - Hexagon Grid */}
                <div className="relative">
                   <div className="grid grid-cols-3 gap-2">
                      {[...Array(9)].map((_, i) => (
                        <motion.div 
                          key={i}
                          animate={{ 
                            opacity: [0.1, 0.4, 0.1],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                          className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center"
                          style={{ clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)" }}
                        >
                           <LinkIcon size={16} className="text-white/20" />
                        </motion.div>
                      ))}
                   </div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="w-32 h-32 rounded-full border-2 border-dashed border-indigo-500/30 flex items-center justify-center"
                      >
                         <Lock size={48} style={{ color: pillar.color }} />
                      </motion.div>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Security Features */}
        <section className="py-24 z-10 relative bg-foreground/[0.02]">
           <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                    <h2 className="text-4xl font-bold mb-6">Decentralized Trust</h2>
                    <p className="text-lg text-foreground/60 leading-relaxed mb-8">
                       Our blockchain solutions ensure that your data is not just secure, but immutable and transparent across all nodes.
                    </p>
                    <ul className="space-y-4">
                       {pillar.features.map((f: string, i: number) => (
                         <li key={i} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}>
                               <Check size={14} />
                            </div>
                            <span className="font-medium">{f}</span>
                         </li>
                       ))}
                    </ul>
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                   {stats.map((stat, i) => (
                     <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                        <stat.icon className="mb-4 opacity-50" size={24} style={{ color: pillar.color }} />
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">{stat.label}</div>
                     </div>
                   ))}
                 </div>
              </div>
           </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
