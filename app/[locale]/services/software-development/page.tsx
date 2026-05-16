"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Code2, ArrowRight, Check, Zap, Shield, BarChart3, Globe2, ChevronLeft, Terminal, Laptop, Layers } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import Link from "next/link"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function SoftwareDevelopmentPage() {
  const t = useTranslations("servicesPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const rawPillars = t.raw("pillars") as any[]
  const pillar = rawPillars?.find((p: any) => p.id === 5) // Software Development ID

  if (!mounted || !pillar) return null

  const stats = [
    { label: "Lines of Code", value: "1M+", icon: Code2 },
    { label: "App Shipped", value: "250+", icon: Laptop },
    { label: "Uptime", value: "99.99%", icon: Shield },
    { label: "Performance", value: "A+", icon: Zap },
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
                  <Code2 size={16} />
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
                    Start Coding
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative flex items-center justify-center"
              >
                {/* Code Terminal Visual */}
                <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#0a051a]/80 backdrop-blur-3xl">
                   <div className="px-4 py-3 bg-white/5 border-b border-white/10 flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                   </div>
                   <div className="p-6 font-mono text-sm space-y-2">
                      <div className="flex gap-2">
                         <span className="text-pink-500">const</span>
                         <span className="text-blue-400">Project</span>
                         <span className="text-white">=</span>
                         <span className="text-yellow-400">{"{"}</span>
                      </div>
                      <div className="pl-4 flex gap-2">
                         <span className="text-white">type:</span>
                         <span className="text-green-400">"Custom Solution"</span>
                         <span className="text-white">,</span>
                      </div>
                      <div className="pl-4 flex gap-2">
                         <span className="text-white">stack:</span>
                         <span className="text-green-400">["Next.js", "AI", "Cloud"]</span>
                      </div>
                      <div className="pl-4 flex gap-2">
                         <span className="text-white">status:</span>
                         <span className="text-green-400">"Accelerating"</span>
                      </div>
                      <div className="flex text-yellow-400">{"}"}</div>
                      <motion.div 
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-2 h-4 bg-indigo-500 inline-block"
                      />
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Tech Stack Row */}
        <section className="py-24 z-10 relative">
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

        <Footer />
      </main>
    </>
  )
}
