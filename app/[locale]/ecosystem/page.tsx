"use client"

import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { HeroParallax } from "@/components/hero-parallax"
import { motion } from "framer-motion"
import { ArrowRight, Check } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import { useEffect, useState } from "react"

export default function EcosystemPage() {
  const t = useTranslations("ecosystemPage")
  const locale = useLocale()
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const products = t.raw("products") as { title: string; link: string; thumbnail: string }[]
  const companies = t.raw("companies") as { title: string; description: string; image: string; color: string; features: string[]; cta: string; }[]

  if (!mounted) return null

  // Custom header content for the parallax hero
  const heroHeader = (
    <div className="max-w-7xl relative mx-auto py-20 md:py-40 px-4 w-full left-0 top-0">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-24 md:mt-32"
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
          <span className="text-sm font-medium tracking-widest uppercase">Ecosystem</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-bold text-foreground"
          style={{ textShadow: isDarkMode ? "0 4px 20px rgba(0,0,0,0.8)" : "0 2px 15px rgba(255,255,255,0.9)" }}
        >
          {t("hero.title")}
        </h1>
        <p className="max-w-2xl text-base md:text-xl mt-8 text-foreground/70"
          style={{ textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.6)" : "0 2px 8px rgba(255,255,255,0.8)" }}
        >
          {t("hero.description")}
        </p>
      </motion.div>
    </div>
  )

  return (
    <>
      <Header />
      <main className="relative overflow-hidden">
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

        <HeroParallax products={products} headerContent={heroHeader} />

        <section id="companies" className="py-16 px-6 md:px-10 lg:px-16 relative z-10">
          <div className="max-w-7xl mx-auto space-y-24">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`rounded-3xl p-8 relative overflow-hidden group ${index % 2 === 1 ? "lg:order-2" : ""}`}
                  style={{
                    background: isDarkMode
                      ? `linear-gradient(145deg, ${company.color}30, ${company.color}10, rgba(2,1,8,0.8))`
                      : `linear-gradient(145deg, ${company.color}20, ${company.color}08, rgba(255,255,255,0.9))`,
                    border: `1px solid ${company.color}40`,
                    boxShadow: `0 20px 60px -20px ${company.color}30`,
                  }}
                >
                  {/* Glow effect */}
                  <div
                    className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[80px] opacity-30 group-hover:opacity-50 transition-opacity duration-700"
                    style={{ backgroundColor: company.color }}
                  />

                  <div className="rounded-2xl overflow-hidden relative">
                    <Image
                      src={company.image}
                      alt={company.title}
                      width={600}
                      height={400}
                      className="w-full h-72 object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(180deg, transparent 40%, ${company.color}80 100%)`,
                      }}
                    />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white text-2xl font-bold drop-shadow-lg">{company.title}</h3>
                    </div>
                  </div>
                </motion.div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <motion.h2
                    className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                    style={{ textShadow: isDarkMode ? "0 2px 10px rgba(0,0,0,0.5)" : "none" }}
                  >
                    {company.title}
                  </motion.h2>
                  <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                    {company.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {company.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${company.color}20` }}
                        >
                          <Check className="w-3.5 h-3.5" style={{ color: company.color }} />
                        </div>
                        <span className="text-foreground/80 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={company.title.toLowerCase().includes("auto") ? `/${locale}/ecosystem/lambordi-auto` : "#contact"}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all hover:gap-3 hover:shadow-lg"
                    style={{
                      backgroundColor: company.color,
                      boxShadow: `0 8px 24px -8px ${company.color}`,
                    }}
                  >
                    {company.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 md:px-10 lg:px-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center rounded-[2.5rem] py-16 px-8 relative overflow-hidden"
            style={{
              background: isDarkMode
                ? "linear-gradient(145deg, rgba(0,102,255,0.2), rgba(99,102,241,0.1), rgba(2,1,8,0.8))"
                : "linear-gradient(145deg, rgba(0,102,255,0.1), rgba(99,102,241,0.05), rgba(255,255,255,0.9))",
              border: isDarkMode ? "1px solid rgba(0,102,255,0.3)" : "1px solid rgba(0,102,255,0.15)",
              boxShadow: isDarkMode
                ? "0 20px 60px -20px rgba(0,102,255,0.3)"
                : "0 20px 60px -20px rgba(0,102,255,0.1)",
            }}
          >
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-500/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px]" />

            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 relative z-10">
              {t("cta.title")}
            </h2>
            <p className="text-foreground/70 text-lg mb-8 relative z-10">
              {t("cta.description")}
            </p>
            <Link
              href="/#contact"
              className="relative z-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {t("cta.button")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  )
}
