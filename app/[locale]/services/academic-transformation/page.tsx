"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { GraduationCap, ArrowRight, Check, Zap, Shield, BarChart3, Globe2, ChevronLeft, BookOpen, Users, Lightbulb } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import Link from "next/link"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function AcademicTransformationPage() {
  const t = useTranslations("servicesPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const rawPillars = t.raw("pillars") as any[]
  const pillar = rawPillars?.find((p: any) => p.id === 2) // Academic Transformation ID

  if (!mounted || !pillar) return null

  const stats = [
    { label: "Learning Gain", value: "+60%", icon: Lightbulb },
    { label: "Students Engaged", value: "50k+", icon: Users },
    { label: "Institutions", value: "120+", icon: Globe2 },
    { label: "Automation", value: "85%", icon: Zap },
  ]

  const pillarsOfEducation = [
    { title: "Personalized Learning", icon: BookOpen, color: "#FF6B35" },
    { title: "Smart Assessment", icon: GraduationCap, color: "#4F46E5" },
    { title: "Data-driven Growth", icon: BarChart3, color: "#A3E635" },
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
                  <GraduationCap size={16} />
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
                    Partner with Us
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative flex items-center justify-center p-6"
              >
                {/* Academic Card Stack */}
                <div className="relative w-full max-w-md">
                   {[0, 1, 2].map((i) => (
                     <motion.div
                       key={i}
                       className="absolute inset-0 rounded-3xl border border-white/10 backdrop-blur-3xl bg-white/5 p-8 flex flex-col justify-between"
                       style={{ 
                         zIndex: 3 - i,
                         transform: `translateY(${i * 20}px) scale(${1 - i * 0.05})`,
                         opacity: 1 - i * 0.3
                       }}
                     >
                        <div className="flex justify-between items-start">
                           <div className="w-10 h-10 rounded-full bg-indigo-500/20" />
                           <div className="h-4 w-24 bg-white/10 rounded-full" />
                        </div>
                        <div className="space-y-3">
                           <div className="h-3 w-full bg-white/10 rounded-full" />
                           <div className="h-3 w-2/3 bg-white/10 rounded-full" />
                        </div>
                     </motion.div>
                   ))}
                   <div className="relative z-10 p-10 h-64 md:h-80 flex flex-col items-center justify-center text-center">
                      <div className="w-24 h-24 rounded-full mb-6 flex items-center justify-center" 
                           style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}>
                         <BookOpen size={48} />
                      </div>
                      <h3 className="text-xl font-bold">Smart LMS</h3>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pillars Grid */}
        <section className="py-24 z-10 relative bg-foreground/[0.02]">
           <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold mb-16">The Future of Education</h2>
              <div className="grid md:grid-cols-3 gap-8">
                 {pillarsOfEducation.map((p, i) => (
                   <motion.div 
                     key={i}
                     whileHover={{ y: -10 }}
                     className="p-10 rounded-[3rem] border border-foreground/[0.05] bg-foreground/[0.02] backdrop-blur-xl"
                   >
                      <div className="w-16 h-16 rounded-2xl mx-auto mb-8 flex items-center justify-center"
                           style={{ backgroundColor: `${p.color}15`, color: p.color }}>
                         <p.icon size={32} />
                      </div>
                      <h3 className="text-xl font-bold">{p.title}</h3>
                   </motion.div>
                 ))}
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

        <Footer />
      </main>
    </>
  )
}
