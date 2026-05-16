"use client"

import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { ArrowRight, Check, BrainCircuit, GraduationCap, Network, Hexagon, Code2, Sparkles } from "lucide-react"
import { FeatureCarousel, FeatureItem } from "@/components/feature-carousel"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import { useEffect, useState } from "react"

export default function ServicesPage() {
  const t = useTranslations("servicesPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const rawPillars = t.raw("pillars") as any[]
  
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

  const getImageForPillar = (id: number) => {
    switch(id) {
      case 0: return "/images/products/2/academy.webp";
      case 1: return "/images/products/2/ai.webp";
      case 2: return "/images/products/2/academy.webp";
      case 3: return "/images/products/2/social.webp";
      case 4: return "/images/products/2/blockchain.webp";
      default: return "/images/products/2/software.webp";
    }
  }

  const carouselFeatures: FeatureItem[] = rawPillars?.map((p: any) => ({
    id: p.id,
    label: p.title,
    icon: getLucideIcon(p.id),
    image: getImageForPillar(p.id),
    description: p.description,
  })) || []

  if (!mounted) return null

  return (
    <>
      <Header />
      <main className="relative overflow-hidden pt-24 min-h-screen">
        {/* Fixed Galaxy Background */}
        <div
          className="fixed inset-0 -z-20 transition-colors duration-500"
          style={{
            background: isDarkMode
              ? "radial-gradient(ellipse 90% 80% at 50% 20%, #0d0b2e 0%, #060418 45%, #020108 100%)"
              : "radial-gradient(ellipse 90% 80% at 50% 20%, #f5f3ff 0%, #faf9ff 50%, #ffffff 100%)",
          }}
        />
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <GalaxyRoomCanvas isDark={isDarkMode} className="opacity-100" mouseParallax={true} />

          {/* Rotating aurora ring */}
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

          {/* Readability overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: isDarkMode ? "rgba(2,1,8,0.42)" : "rgba(255,255,255,0.45)",
            }}
          />
        </div>

        {/* Hero Section */}
        <section className="py-20 px-6 md:px-10 lg:px-16 relative z-10">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
                style={{
                  background: isDarkMode ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.05)",
                  border: isDarkMode ? "1px solid rgba(99,102,241,0.2)" : "1px solid rgba(99,102,241,0.15)",
                  color: isDarkMode ? "#a5b4fc" : "#4f46e5",
                }}
              >
                <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                <span className="text-sm font-medium tracking-widest uppercase">Expertise</span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6"
                  style={{ textShadow: isDarkMode ? "0 4px 20px rgba(0,0,0,0.8)" : "0 2px 15px rgba(255,255,255,0.9)" }}
              >
                {t("hero.title")}
              </h1>
              <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed"
                 style={{ textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.6)" : "0 2px 8px rgba(255,255,255,0.8)" }}
              >
                {t("hero.description")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Feature Carousel */}
        <section className="relative z-10 py-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <FeatureCarousel features={carouselFeatures} />
          </motion.div>
        </section>

        {/* Detailed Services Section */}
        <section className="py-24 px-6 md:px-10 lg:px-16 relative z-10">
          <div className="max-w-7xl mx-auto space-y-32">
            {rawPillars?.map((pillar, index) => {
              const Icon = getLucideIcon(pillar.id)
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`grid lg:grid-cols-2 gap-16 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Visual Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`rounded-[2.5rem] p-10 relative overflow-hidden group ${index % 2 === 1 ? "lg:order-2" : ""}`}
                    style={{
                      background: isDarkMode
                        ? `linear-gradient(145deg, ${pillar.color}20, ${pillar.color}05, rgba(2,1,8,0.8))`
                        : `linear-gradient(145deg, ${pillar.color}15, ${pillar.color}02, rgba(255,255,255,0.9))`,
                      border: `1px solid ${pillar.color}30`,
                      boxShadow: `0 20px 60px -20px ${pillar.color}20`,
                    }}
                  >
                    <div
                      className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[80px] opacity-30 group-hover:opacity-50 transition-opacity duration-700"
                      style={{ backgroundColor: pillar.color }}
                    />
                    
                    <div className="relative z-10">
                      <div className="w-20 h-20 rounded-3xl mb-8 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-2xl"
                           style={{ 
                             backgroundColor: `${pillar.color}15`, 
                             border: `1px solid ${pillar.color}40`,
                             color: pillar.color
                           }}>
                        <Icon size={40} strokeWidth={1.5} />
                      </div>
                      
                      <span className="text-sm font-bold uppercase tracking-widest mb-3 block"
                            style={{ color: pillar.color }}>
                        {pillar.subtitle}
                      </span>
                      
                      <h3 className="text-3xl md:text-4xl font-bold mt-2 text-foreground mb-6"
                          style={{ textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.5)" : "none" }}>
                        {pillar.title}
                      </h3>
                      
                      <p className="text-lg leading-relaxed text-foreground/80 font-medium">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Content Details */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <p className="text-foreground/70 text-lg leading-relaxed mb-10">
                      {pillar.fullDescription}
                    </p>

                    <h4 className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-6 flex items-center gap-4">
                      <span className="w-8 h-px bg-border"></span>
                      Key Features
                    </h4>
                    
                    <ul className="space-y-4 mb-10">
                      {pillar.features.map((feature: string, featureIndex: number) => (
                        <li key={featureIndex} className="flex items-start gap-4">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: `${pillar.color}20` }}
                          >
                            <Check className="w-3.5 h-3.5" style={{ color: pillar.color }} />
                          </div>
                          <span className="text-foreground/80 font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {(() => {
                      const getSlug = (id: number) => {
                        switch(id) {
                          case 1: return "business-intelligence";
                          case 2: return "academic-transformation";
                          case 3: return "social-media";
                          case 4: return "blockchain";
                          case 5: return "software-development";
                          default: return "";
                        }
                      }
                      return (
                        <Link
                          href={`/${locale}/services/${getSlug(pillar.id)}`}
                          className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold text-white transition-all hover:gap-4 hover:shadow-xl"
                          style={{ 
                            backgroundColor: pillar.color,
                            boxShadow: `0 8px 24px -8px ${pillar.color}`
                          }}
                        >
                          Explore Details
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )
                    })()}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 md:px-10 lg:px-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center rounded-[3rem] py-20 px-8 relative overflow-hidden"
            style={{
              background: isDarkMode
                ? "linear-gradient(145deg, rgba(99,102,241,0.2), rgba(168,85,247,0.1), rgba(2,1,8,0.8))"
                : "linear-gradient(145deg, rgba(99,102,241,0.1), rgba(168,85,247,0.05), rgba(255,255,255,0.9))",
              border: isDarkMode ? "1px solid rgba(99,102,241,0.3)" : "1px solid rgba(99,102,241,0.15)",
              boxShadow: isDarkMode
                ? "0 30px 60px -20px rgba(99,102,241,0.3)"
                : "0 30px 60px -20px rgba(99,102,241,0.1)",
            }}
          >
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 relative z-10">
              {t("cta.title")}
            </h2>
            <p className="text-foreground/70 text-xl mb-10 max-w-2xl mx-auto relative z-10">
              {t("cta.description")}
            </p>
            <Link
              href="/contact"
              className="relative z-10 inline-flex items-center gap-3 rounded-full bg-primary px-10 py-5 text-lg font-bold text-primary-foreground hover:bg-primary/90 transition-all hover:scale-105 shadow-[0_0_40px_rgba(99,102,241,0.4)]"
            >
              {t("cta.button")}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  )
}
