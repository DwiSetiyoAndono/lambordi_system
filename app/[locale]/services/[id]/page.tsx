"use client"

import { useParams } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { ArrowRight, Check, BrainCircuit, GraduationCap, Network, Hexagon, Code2, Sparkles, ChevronLeft, Zap, Shield, BarChart3, Globe2 } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import Link from "next/link"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function ServiceDetailPage() {
  const params = useParams()
  const id = Number(params.id)
  const t = useTranslations("servicesPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const rawPillars = t.raw("pillars") as any[]
  const pillar = rawPillars?.find((p: any) => p.id === id)

  if (!mounted || !pillar) return null

  const getLucideIcon = (id: number) => {
    switch (id) {
      case 1: return BrainCircuit;
      case 2: return GraduationCap;
      case 3: return Network;
      case 4: return Hexagon;
      case 5: return Code2;
      default: return Sparkles;
    }
  }

  const Icon = getLucideIcon(pillar.id)

  const stats = [
    { label: "Efficiency", value: "95%", icon: Zap },
    { label: "Reliability", value: "99.9%", icon: Shield },
    { label: "Growth", value: "40%", icon: BarChart3 },
    { label: "Reach", value: "Global", icon: Globe2 },
  ]

  return (
    <>
      <Header />
      <main className="relative overflow-hidden min-h-screen">
        {/* Dynamic Background */}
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
          <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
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
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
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
                    Start Project
                  </Link>
                  <button
                    className="px-8 py-4 rounded-full font-bold border border-foreground/10 hover:bg-foreground/5 transition-all"
                  >
                    Download Brochure
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, type: "spring" }}
                className="relative aspect-square flex items-center justify-center"
              >
                {/* Decorative Rings */}
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute border border-dashed"
                    style={{ 
                      width: `${40 + i * 20}%`, 
                      height: `${40 + i * 20}%`,
                      borderColor: `${pillar.color}20`,
                      borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%"
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
                  />
                ))}

                <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-[3rem] flex items-center justify-center shadow-2xl"
                     style={{ 
                       background: `linear-gradient(135deg, ${pillar.color}30, ${pillar.color}05)`,
                       border: `1px solid ${pillar.color}40`,
                       backdropFilter: 'blur(20px)'
                     }}>
                  <Icon size={120} strokeWidth={1} className="drop-shadow-2xl" style={{ color: pillar.color }} />
                  
                  {/* Floating particles */}
                  <motion.div 
                    animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute -top-10 -right-10 w-20 h-20 rounded-full blur-2xl opacity-50"
                    style={{ backgroundColor: pillar.color }}
                  />
                  <motion.div 
                    animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                    className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full blur-2xl opacity-40"
                    style={{ backgroundColor: pillar.color }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <section className="py-20 z-10 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-foreground/[0.03] border border-foreground/[0.05] backdrop-blur-md text-center"
                >
                  <stat.icon className="mx-auto mb-4 opacity-50" size={24} style={{ color: pillar.color }} />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-foreground/40">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Deep Dive */}
        <section className="py-32 px-6 md:px-10 lg:px-16 z-10 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Cutting-edge Capabilities</h2>
              <p className="text-foreground/50 max-w-2xl mx-auto">Our {pillar.title} service is designed to deliver maximum impact with minimum friction.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pillar.features.map((feature: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-8 rounded-[2rem] bg-foreground/[0.02] border border-foreground/[0.05] hover:border-indigo-500/30 transition-all hover:bg-foreground/[0.04]"
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6"
                       style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}>
                    <Check size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    High-performance implementation of {feature.toLowerCase()} to ensure your business stays ahead of the competition.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-6 md:px-10 lg:px-16 z-10 relative">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
              style={{ 
                background: isDarkMode ? `linear-gradient(135deg, ${pillar.color}20, transparent)` : `linear-gradient(135deg, ${pillar.color}05, transparent)`,
                border: `1px solid ${pillar.color}20`
              }}
            >
              <div className="absolute top-0 right-0 w-64 h-64 blur-[120px] opacity-20" style={{ backgroundColor: pillar.color }} />
              <div className="absolute bottom-0 left-0 w-64 h-64 blur-[120px] opacity-20" style={{ backgroundColor: pillar.color }} />
              
              <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10">Ready to transform your business?</h2>
              <p className="text-lg text-foreground/70 mb-12 max-w-2xl mx-auto relative z-10">
                Contact our expert team today to discuss how our {pillar.title} solutions can help you achieve your goals.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 relative z-10">
                <Link
                  href="/contact"
                  className="px-10 py-5 rounded-full font-bold text-white shadow-2xl transition-all hover:scale-105 active:scale-95"
                  style={{ 
                    backgroundColor: pillar.color,
                    boxShadow: `0 15px 45px -10px ${pillar.color}`
                  }}
                >
                  Get Started Now
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
