"use client"

import Link from "next/link"
import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { ArrowRight, Check, ArrowUpRight, BrainCircuit, GraduationCap, Network, Hexagon, Code2, Sparkles } from "lucide-react"
import { CardStack, CardStackItem } from "@/components/card-stack"
import { useTranslations } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function ProductsPage() {
  const t = useTranslations("productsPage")
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)
  const products = t.raw("items") as any[]

  useEffect(() => setMounted(true), [])

  // Auto-scroll for mobile slider
  useEffect(() => {
    if (!mounted) return
    
    const slider = document.getElementById('mobile-product-slider')
    if (!slider) return

    let currentIndex = 0
    const itemsCount = products?.length || 0
    
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % itemsCount
      const nextCard = document.getElementById(`mobile-card-${currentIndex}`)
      if (nextCard && slider) {
        slider.scrollTo({
          left: nextCard.offsetLeft - 24, // 24 is roughly the padding/offset
          behavior: 'smooth'
        })
      }
    }, 4000)

    return () => clearInterval(interval)
  }, [mounted, products])

  // Helper to assign specific images to products based on index
  const getProductImage = (index: number) => {
    switch(index) {
      case 0: return "/images/products/1/ai.webp";
      case 1: return "/images/products/1/smart.webp";
      case 2: return "/images/products/1/social.webp";
      case 3: return "/images/products/1/blockchain.webp";
      case 4: return "/images/products/1/software.webp";
      default: return "/images/products/1/ai.webp";
    }
  }

  const getLucideIcon = (index: number) => {
    switch (index) {
      case 0: return BrainCircuit;
      case 1: return GraduationCap;
      case 2: return Network;
      case 3: return Hexagon;
      case 4: return Code2;
      default: return Sparkles;
    }
  }

  if (!mounted) return null

  return (
    <>
      <Header />
      <main className="relative overflow-hidden pt-40 md:pt-32 min-h-screen">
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
        <section className="py-4 md:py-20 px-6 md:px-10 lg:px-16 relative z-10">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-6 md:mb-8"
                style={{
                  background: isDarkMode ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.05)",
                  border: isDarkMode ? "1px solid rgba(99,102,241,0.2)" : "1px solid rgba(99,102,241,0.15)",
                  color: isDarkMode ? "#a5b4fc" : "#4f46e5",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                <span className="text-xs md:text-sm font-medium tracking-widest uppercase">Products</span>
              </div>

              <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 md:mb-6"
                  style={{ textShadow: isDarkMode ? "0 4px 20px rgba(0,0,0,0.8)" : "0 2px 15px rgba(255,255,255,0.9)" }}
              >
                {t("hero.title")}
              </h1>
              <p className="text-base md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed"
                 style={{ textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.6)" : "0 2px 8px rgba(255,255,255,0.8)" }}
              >
                {t("hero.description")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Products Overview Section */}
        <section className="pt-2 pb-16 relative z-10 overflow-visible -mt-4">
          <div className="max-w-7xl mx-auto">
            {/* Desktop View: CardStack */}
            <div className="hidden md:flex items-center justify-center px-10 lg:px-16">
              <CardStack 
                autoAdvance={true}
                intervalMs={4000}
                items={products?.map((p: any, index: number) => ({
                  id: index,
                  title: p.title,
                  description: p.description,
                  pricing: p.pricing,
                  color: p.color,
                  cta: p.cta,
                  imageSrc: getProductImage(index),
                  features: p.features,
                })) || []}
                renderCard={(item, state) => (
                  <div 
                    className="relative h-full w-full rounded-2xl overflow-hidden group"
                    style={{
                      background: isDarkMode
                        ? `linear-gradient(145deg, ${item.color}20, ${item.color}05, rgba(2,1,8,0.9))`
                        : `linear-gradient(145deg, ${item.color}20, ${item.color}05, rgba(255,255,255,0.9))`,
                      border: `1px solid ${item.color}40`,
                    }}
                  >
                    <div className="absolute inset-0">
                      {item.imageSrc && (
                        <img
                          src={item.imageSrc}
                          alt={item.title}
                          className={cn(
                            "h-full w-full object-cover transition-all duration-700",
                            state.active ? "opacity-90 blur-0 grayscale-0 scale-100" : "opacity-40 blur-[2px] grayscale-[50%] scale-110"
                          )}
                          draggable={false}
                          loading="eager"
                        />
                      )}
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10" />
                    
                    {state.active && (
                      <div 
                        className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[80px] opacity-40 pointer-events-none"
                        style={{ backgroundColor: item.color }}
                      />
                    )}

                    <div className="relative z-10 flex h-full flex-col p-6">
                      <div className="flex justify-between items-start mb-auto">
                        <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full backdrop-blur-md bg-white/10 border border-white/20 text-white shadow-lg">
                          {item.pricing}
                        </span>
                      </div>

                      <div className="mt-auto flex flex-col gap-2 bg-black/60 backdrop-blur-md p-5 -mx-2 -mb-2 rounded-2xl border border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
                        <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: `inset 0 0 30px ${item.color}15` }} />
                        <h3 className="relative z-10 text-xl md:text-2xl font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight">
                          {item.title}
                        </h3>
                        
                        <div className="transition-all duration-500 overflow-hidden relative z-10">
                          <p className="text-white/90 text-xs md:text-sm leading-relaxed line-clamp-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                            {item.description}
                          </p>
                        </div>

                        <div className={cn(
                          "relative z-10 transition-all duration-500 overflow-hidden flex flex-col gap-3",
                          state.active ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0 mt-0"
                        )}>
                          <ul className="space-y-1.5">
                            {item.features?.slice(0, 3).map((f: string, i: number) => (
                              <li key={i} className="flex items-center gap-2 text-white/95 text-xs drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                                <Check className="w-3 h-3" style={{ color: item.color }} />
                                <span className="truncate">{f}</span>
                              </li>
                            ))}
                          </ul>
                          <div 
                            className="inline-flex items-center justify-between w-full mt-2 pt-3 border-t border-white/10 text-xs font-bold text-white group/btn"
                          >
                            <span style={{ color: item.color }}>{item.cta}</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" style={{ color: item.color }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              />
            </div>

            {/* Mobile View: Horizontal Slider */}
            <div className="md:hidden px-6 overflow-visible">
              <div 
                id="mobile-product-slider"
                className="flex overflow-x-auto gap-5 pb-10 snap-x snap-mandatory no-scrollbar scroll-smooth"
              >
                {products?.map((p: any, index: number) => {
                  const Icon = getLucideIcon(index);
                  const imageSrc = getProductImage(index);
                  
                  return (
                    <motion.div 
                      key={index}
                      id={`mobile-card-${index}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="min-w-[85vw] snap-center rounded-[2.5rem] overflow-hidden border relative flex flex-col shadow-2xl"
                      style={{
                        background: isDarkMode ? "rgba(10, 5, 20, 0.8)" : "rgba(255, 255, 255, 0.9)",
                        borderColor: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)",
                        backdropFilter: "blur(30px)",
                      }}
                    >
                      {/* Image Top */}
                      <div className="h-56 relative overflow-hidden">
                        {imageSrc && (
                          <img
                            src={imageSrc}
                            alt={p.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div 
                          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"
                        />
                        
                        <div 
                          className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-accent text-white shadow-xl shadow-accent/20 z-20"
                        >
                          {p.pricing}
                        </div>

                        <div 
                          className="absolute bottom-0 left-0 right-0 p-6 z-20"
                        >
                          <div 
                            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 backdrop-blur-xl shadow-lg border border-white/20"
                            style={{ background: `${p.color}40` }}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-2xl font-black text-white leading-tight drop-shadow-lg uppercase tracking-tight">
                            {p.title}
                          </h3>
                        </div>
                      </div>

                      <div className="p-7 flex flex-col flex-1">
                        <p className={cn(
                          "text-sm leading-relaxed mb-6 font-medium",
                          isDarkMode ? "text-white/70" : "text-slate-600"
                        )}>
                          {p.description}
                        </p>
                        
                        <div className="space-y-3 mb-8 flex-1">
                          {p.features?.slice(0, 4).map((feature: string, i: number) => (
                            <div key={i} className="flex items-start gap-3">
                              <div className="mt-1 w-4 h-4 rounded-full bg-accent/20 flex-shrink-0 flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-accent" strokeWidth={4} />
                              </div>
                              <span className={cn(
                                "text-xs font-bold",
                                isDarkMode ? "text-white/90" : "text-slate-800"
                              )}>{feature}</span>
                            </div>
                          ))}
                        </div>

                        <Link
                          href="#contact"
                          className="w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-foreground text-background font-black text-sm uppercase tracking-widest transition-all active:scale-95 shadow-xl"
                        >
                          {p.cta}
                          <ArrowRight className="w-5 h-5" />
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              
              {/* Pagination Dots for Mobile */}
              <div className="flex justify-center gap-2 -mt-6 mb-4">
                {products?.map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-foreground/20" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Products Section */}
        <section className="py-16 px-6 md:px-10 lg:px-16 relative z-10">
          <div className="max-w-7xl mx-auto space-y-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4"
                  style={{ textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.5)" : "none" }}>
                {t("detailTitle")}
              </h2>
            </div>

            {products?.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Card with Image */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`relative rounded-[2.5rem] p-6 lg:p-8 overflow-hidden group ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  style={{
                    background: isDarkMode
                      ? `linear-gradient(145deg, ${product.color}20, ${product.color}05, rgba(2,1,8,0.8))`
                      : `linear-gradient(145deg, ${product.color}15, ${product.color}02, rgba(255,255,255,0.9))`,
                    border: `1px solid ${product.color}30`,
                    boxShadow: `0 20px 60px -20px ${product.color}20`,
                  }}
                >
                  <div
                    className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[80px] opacity-30 group-hover:opacity-60 transition-opacity duration-700"
                    style={{ backgroundColor: product.color }}
                  />
                  <div
                    className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                    style={{ backgroundColor: product.color }}
                  />
                  
                  <div className="relative z-10 rounded-[1.5rem] overflow-hidden border border-white/10 shadow-2xl bg-black/20 aspect-video">
                    <Image 
                      src={getProductImage(index)}
                      alt={product.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div className="bg-background/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
                        <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                          {product.pricing}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Content Details */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
                       style={{ 
                         backgroundColor: `${product.color}15`,
                         border: `1px solid ${product.color}30`
                       }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: product.color }} />
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: product.color }}>
                      Product {(index + 1).toString().padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
                      style={{ textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.5)" : "none" }}>
                    {product.title}
                  </h3>
                  
                  <p className="text-foreground/70 text-lg leading-relaxed mb-8">
                    {product.description}
                  </p>

                  <h4 className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-6 flex items-center gap-4">
                    <span className="w-8 h-px bg-border"></span>
                    Key Features
                  </h4>

                  <div className="grid sm:grid-cols-2 gap-4 mb-10">
                    {product.features.map((feature: string, featureIndex: number) => (
                      <div key={featureIndex} className="flex items-start gap-3 bg-card/40 backdrop-blur-sm p-4 rounded-2xl border border-border/50 transition-colors hover:border-border">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ backgroundColor: `${product.color}20` }}
                        >
                          <Check className="w-3.5 h-3.5" style={{ color: product.color }} />
                        </div>
                        <span className="text-foreground/80 font-medium text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-bold text-white transition-all hover:gap-4 hover:shadow-xl group"
                    style={{ 
                      backgroundColor: product.color,
                      boxShadow: `0 8px 24px -8px ${product.color}`
                    }}
                  >
                    {product.cta}
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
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
                ? "linear-gradient(145deg, rgba(0,102,255,0.2), rgba(99,102,241,0.1), rgba(2,1,8,0.8))"
                : "linear-gradient(145deg, rgba(0,102,255,0.1), rgba(99,102,241,0.05), rgba(255,255,255,0.9))",
              border: isDarkMode ? "1px solid rgba(0,102,255,0.3)" : "1px solid rgba(0,102,255,0.15)",
              boxShadow: isDarkMode
                ? "0 30px 60px -20px rgba(0,102,255,0.3)"
                : "0 30px 60px -20px rgba(0,102,255,0.1)",
            }}
          >
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px]" />

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 relative z-10">
              {t("cta.title")}
            </h2>
            <p className="text-foreground/70 text-xl mb-10 max-w-2xl mx-auto relative z-10">
              {t("cta.description")}
            </p>
            <Link
              href="/contact"
              className="relative z-10 inline-flex items-center gap-3 rounded-full bg-primary px-10 py-5 text-lg font-bold text-primary-foreground hover:bg-primary/90 transition-all hover:scale-105 shadow-[0_0_40px_rgba(0,102,255,0.3)]"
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
