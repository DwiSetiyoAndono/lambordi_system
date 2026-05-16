"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { BrainCircuit, ArrowRight, Check, Zap, Shield, BarChart3, Globe2, ChevronLeft, LineChart, Database, Cpu } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import Link from "next/link"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function BusinessIntelligencePage() {
  const t = useTranslations("servicesPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const rawPillars = t.raw("pillars") as any[]
  const pillar = rawPillars?.find((p: any) => p.id === 1) // Business Intelligence ID

  if (!mounted || !pillar) return null

  const stats = [
    { label: "Data Accuracy", value: "99.9%", icon: Shield },
    { label: "Processing Speed", value: "Real-time", icon: Zap },
    { label: "ROI Average", value: "+45%", icon: BarChart3 },
    { label: "Insights/Day", value: "10k+", icon: Cpu },
  ]

  const technicalSteps = [
    { title: "Data Collection", desc: "Aggregating raw data from multi-channel sources.", icon: Database },
    { title: "AI Analysis", desc: "Machine learning models processing complex patterns.", icon: BrainCircuit },
    { title: "Visual Reporting", desc: "Interactive dashboards for strategic decision making.", icon: LineChart },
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
                  <BrainCircuit size={16} className="animate-pulse" />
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
                    Discuss Your Strategy
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, type: "spring" }}
                className="relative flex items-center justify-center"
              >
                {/* Data Visual Decoration */}
                <div className="relative z-10 w-full max-w-lg p-10 rounded-[3rem] border border-white/10 backdrop-blur-3xl bg-white/5 shadow-2xl overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
                   <div className="space-y-6">
                      <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                      <div className="flex gap-4 items-end h-32">
                         {[60, 40, 80, 50, 90, 30].map((h, i) => (
                           <motion.div 
                             key={i} 
                             initial={{ height: 0 }}
                             animate={{ height: `${h}%` }}
                             transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                             className="flex-1 rounded-t-lg" 
                             style={{ backgroundColor: pillar.color, opacity: 0.3 + (i * 0.1) }} 
                           />
                         ))}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                         <div className="h-20 rounded-2xl bg-white/5 border border-white/10 p-4">
                            <div className="text-[10px] text-white/40 uppercase font-bold mb-1">Growth</div>
                            <div className="text-xl font-bold text-green-400">+24.5%</div>
                         </div>
                         <div className="h-20 rounded-2xl bg-white/5 border border-white/10 p-4">
                            <div className="text-[10px] text-white/40 uppercase font-bold mb-1">Efficiency</div>
                            <div className="text-xl font-bold text-blue-400">89.2%</div>
                         </div>
                      </div>
                   </div>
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

        {/* Process Section */}
        <section className="py-32 px-6 md:px-10 lg:px-16 z-10 relative bg-foreground/[0.01]">
           <div className="max-w-7xl mx-auto">
              <div className="text-center mb-20">
                 <h2 className="text-4xl font-bold mb-4">Our BI Workflow</h2>
                 <p className="text-foreground/50">Turning complex data into actionable intelligence.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-12">
                 {technicalSteps.map((step, i) => (
                   <motion.div key={i} className="relative text-center group">
                      <div className="w-20 h-20 rounded-3xl bg-foreground/5 border border-foreground/10 mx-auto flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500"
                           style={{ color: pillar.color }}>
                         <step.icon size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                      <p className="text-foreground/60">{step.desc}</p>
                      {i < 2 && (
                        <div className="hidden md:block absolute top-10 -right-6 text-foreground/10">
                           <ArrowRight size={32} />
                        </div>
                      )}
                   </motion.div>
                 ))}
              </div>
           </div>
        </section>

        {/* Features Grid */}
        <section className="py-32 px-6 md:px-10 lg:px-16 z-10 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">BI Core Features</h2>
              <p className="text-foreground/50 max-w-2xl mx-auto">Scalable data solutions for modern enterprises.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pillar.features.map((feature: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="group p-8 rounded-[2rem] bg-foreground/[0.02] border border-foreground/[0.05] hover:border-indigo-500/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                       style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}>
                    <Check size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    Optimize your business with integrated {feature.toLowerCase()} systems.
                  </p>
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
