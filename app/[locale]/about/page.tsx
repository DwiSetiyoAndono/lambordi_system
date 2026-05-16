"use client"

import { useTranslations } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Check, Eye, Target, BrainCircuit, GraduationCap, Network, Hexagon, Code2, Sparkles } from "lucide-react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import AboutTeam from "@/components/about-team"
import BrandMarquee from "@/components/brand-marquee"
import { LogoTrail } from "@/components/ui/logo-trail"
import { useEffect, useState } from "react"

export default function AboutPage() {
  const t = useTranslations("aboutPage")
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const stats = t.raw("stats") as { value: string; label: string }[]
  
  // For interactive video container parallax
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 20, 
        y: (e.clientY / window.innerHeight - 0.5) * 20 
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])
  const pillars = t.raw("pillars.items") as { title: string; subtitle: string; description: string; icon: string }[]
  const portfolioItems = t.raw("portfolio.items") as { category: string; title: string; description: string; features: string[]; cta: string }[]

  const getLucideIcon = (index: number, size = 32, color = "currentColor") => {
    const props = { size, color, strokeWidth: 1.5 };
    switch (index) {
      case 0: return <BrainCircuit {...props} />;
      case 1: return <GraduationCap {...props} />;
      case 2: return <Network {...props} />;
      case 3: return <Code2 {...props} />;
      case 4: return <Hexagon {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  const pillarColors = ["#0066FF", "#FF6B35", "#FF69B4", "#8B5CF6", "#A3E635"]
  const portfolioColors = ["#0066FF", "#FF6B35", "#A3E635"]

  // Glassmorphic classes based on theme
  const glassCard = isDarkMode
    ? "bg-white/[0.03] border border-white/[0.08] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
    : "bg-white/[0.6] border border-black/[0.05] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.05)]"
    
  const glassCardHover = isDarkMode
    ? "hover:bg-white/[0.06] hover:border-white/[0.12]"
    : "hover:bg-white/[0.8] hover:border-black/[0.1]"

  if (!mounted) return null

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* ── Fixed Galaxy Background ── */}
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
        
        {/* Rotating aurora conic rings */}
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

        {/* Readability overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDarkMode
              ? "rgba(2,1,8,0.42)"
              : "rgba(255,255,255,0.45)",
          }}
        />
      </div>

      <Header />

      {/* ── Hero Section with Video & Galaxy ── */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-48 pb-16 px-6 z-10">
        
        {/* User's Original Video Background blended with Galaxy */}
        <motion.div 
          className="absolute inset-4 md:inset-8 lg:inset-12 top-36 md:top-40 -z-10 rounded-3xl overflow-hidden shadow-2xl"
          animate={{ x: mousePos.x, y: mousePos.y }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          style={{
            boxShadow: isDarkMode 
              ? "0 0 60px rgba(99,102,241,0.2), inset 0 0 20px rgba(255,255,255,0.05)"
              : "0 0 60px rgba(99,102,241,0.1), inset 0 0 20px rgba(0,0,0,0.05)"
          }}
        >
          {/* Glass overlay so video blends nicely with galaxy theme */}
          <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px] z-[2]" />
          
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
          >
            <source
              src="/videos/kling_20260505_VIDEO_Image1Futu_4873_0.mp4"
              type="video/mp4"
            />
          </video>

          {/* Logo trail overlay — AI logos follow the cursor */}
          <LogoTrail
            logoSize={48}
            throttleMs={60}
            fadeDuration={900}
            className="z-[3]"
          />
        </motion.div>

        <div className="text-center max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: isDarkMode ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.05)",
              border: isDarkMode ? "1px solid rgba(99,102,241,0.2)" : "1px solid rgba(99,102,241,0.15)",
              color: isDarkMode ? "#a5b4fc" : "#4f46e5",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            <span className="text-sm font-medium tracking-widest uppercase">{t("hero.eyebrow")}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6 text-foreground drop-shadow-xl"
            style={{
              textShadow: isDarkMode ? "0 4px 20px rgba(0,0,0,0.8)" : "0 2px 15px rgba(255,255,255,0.9)",
            }}
          >
            {t("hero.title")} <br />
            <span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 inline-block"
              style={{
                filter: isDarkMode ? "drop-shadow(0 4px 15px rgba(0,0,0,0.6))" : "drop-shadow(0 2px 10px rgba(255,255,255,0.8))"
              }}
            >
              {t("hero.highlight")}
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl lg:text-2xl text-foreground/80 leading-relaxed max-w-3xl mx-auto mb-10 font-medium"
            style={{
              textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.8)" : "0 2px 8px rgba(255,255,255,0.9)",
            }}
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link href="#portfolio" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all flex items-center gap-2">
              {t("hero.cta")}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className={`px-8 py-4 rounded-full font-semibold transition-all ${glassCard} ${glassCardHover} text-foreground`}>
              {t("hero.ctaSecondary")}
            </Link>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10"
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group relative rounded-2xl p-6 text-center overflow-hidden cursor-pointer"
              style={{
                background: isDarkMode 
                  ? "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0.4) 100%)"
                  : "linear-gradient(145deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.4) 100%)",
                border: isDarkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.5)",
                boxShadow: isDarkMode 
                  ? "0 10px 30px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)"
                  : "0 10px 30px -10px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,1)",
                backdropFilter: "blur(16px)"
              }}
            >
              {/* Animated Gradient Border on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{
                  background: "linear-gradient(45deg, transparent, rgba(99,102,241,0.3), transparent)",
                  padding: "1px",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude"
                }}
              />
              
              {/* Background Glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: isDarkMode
                    ? "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.2) 0%, transparent 70%)"
                    : "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.1) 0%, transparent 70%)"
                }}
              />

              <h4 className="relative text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 mb-2 drop-shadow-sm group-hover:scale-110 transition-transform duration-500 origin-bottom">
                {stat.value}
              </h4>
              <p className="relative text-sm md:text-base text-foreground/70 font-semibold uppercase tracking-widest group-hover:text-foreground transition-colors duration-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Vision & Mission Section ── */}
      <section className="py-24 px-6 md:px-10 lg:px-16 z-10 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">{t("visionMission.eyebrow")}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`rounded-[2rem] p-10 md:p-12 relative overflow-hidden group ${glassCard}`}
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-150" />
              <Eye className="w-12 h-12 text-blue-500 mb-6 relative z-10" />
              <h3 className="text-3xl font-bold mb-4 text-foreground relative z-10">{t("visionMission.visionTitle")}</h3>
              <p className="text-foreground/70 leading-relaxed text-lg relative z-10">
                {t("visionMission.visionDesc")}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`rounded-[2rem] p-10 md:p-12 relative overflow-hidden group ${glassCard}`}
            >
              <div className="absolute top-0 left-0 w-64 h-64 bg-orange-500/20 rounded-full blur-[80px] -ml-32 -mt-32 transition-transform duration-700 group-hover:scale-150" />
              <Target className="w-12 h-12 text-orange-500 mb-6 relative z-10" />
              <h3 className="text-3xl font-bold mb-4 text-foreground relative z-10">{t("visionMission.missionTitle")}</h3>
              <p className="text-foreground/70 leading-relaxed text-lg relative z-10">
                {t("visionMission.missionDesc")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <AboutTeam />

      {/* ── Core Pillars Section ── */}
      <section className="py-24 px-6 md:px-10 lg:px-16 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold tracking-widest text-indigo-500 uppercase mb-3 block">
              {t("pillars.eyebrow")}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              {t("pillars.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{t("pillars.highlight")}</span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
              {t("pillars.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className={`rounded-3xl p-8 relative overflow-hidden group transition-all duration-300 ${glassCard} ${glassCardHover}`}
              >
                {/* Glowing top border based on pillar color */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1 opacity-70 transition-all duration-300 group-hover:h-2"
                  style={{ backgroundColor: pillarColors[index % pillarColors.length] }} 
                />
                
                {/* Ambient glow behind the card */}
                <div 
                  className="absolute -right-20 -bottom-20 w-40 h-40 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: pillarColors[index % pillarColors.length] }} 
                />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-[1.25rem] mb-6 flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                       style={{ 
                         backgroundColor: `${pillarColors[index % pillarColors.length]}15`, 
                         border: `1px solid ${pillarColors[index % pillarColors.length]}40`,
                         boxShadow: `0 8px 24px ${pillarColors[index % pillarColors.length]}30`
                       }}>
                    {getLucideIcon(index, 32, pillarColors[index % pillarColors.length])}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider mb-2 block" style={{ color: pillarColors[index % pillarColors.length] }}>
                    {pillar.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">{pillar.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ecosystem Portfolio Section ── */}
      <section id="portfolio" className="py-24 px-6 md:px-10 lg:px-16 z-10 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-sm font-semibold tracking-widest text-indigo-500 uppercase mb-3 block">
              {t("portfolio.eyebrow")}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              {t("portfolio.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">{t("portfolio.highlight")}</span>
            </h2>
          </div>

          <div className="space-y-32">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div 
                    className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6"
                    style={{ backgroundColor: `${portfolioColors[index % portfolioColors.length]}15`, color: portfolioColors[index % portfolioColors.length] }}
                  >
                    {item.category}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 text-lg leading-relaxed mb-8">
                    {item.description}
                  </p>
                  <ul className="space-y-4 mb-10">
                    {item.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-4">
                        <div 
                          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${portfolioColors[index % portfolioColors.length]}20` }}
                        >
                          <Check className="w-3.5 h-3.5" style={{ color: portfolioColors[index % portfolioColors.length] }} />
                        </div>
                        <span className="text-foreground/80 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-3 font-bold transition-all hover:gap-4 px-6 py-3 rounded-full"
                    style={{ 
                      backgroundColor: portfolioColors[index % portfolioColors.length],
                      color: "#fff",
                      boxShadow: `0 8px 24px -8px ${portfolioColors[index % portfolioColors.length]}`
                    }}
                  >
                    {item.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Visual */}
                <div 
                  className={`rounded-[2.5rem] min-h-[450px] flex items-center justify-center relative overflow-hidden shadow-2xl ${index % 2 === 1 ? "lg:order-1" : ""}`}
                  style={{ backgroundColor: portfolioColors[index % portfolioColors.length] }}
                >
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.2) 0%, transparent 60%)`,
                    }}
                  />
                  {/* Floating abstract elements representing the portfolio */}
                  <motion.div 
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute w-64 h-64 bg-white/10 backdrop-blur-3xl rounded-full border border-white/20 pointer-events-none"
                  />
                  <motion.div 
                    animate={{ y: [0, 30, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute w-32 h-32 bg-black/10 backdrop-blur-3xl rounded-3xl border border-white/10 -ml-40 mt-32 pointer-events-none"
                  />
                  <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-full">
                    <span className="text-white text-xl md:text-2xl font-bold tracking-widest uppercase">
                      Coming Soon
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <BrandMarquee />
    </main>
  )
}
