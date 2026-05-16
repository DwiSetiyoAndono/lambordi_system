"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useTranslations } from "next-intl"
import { useDarkMode } from "@/contexts/dark-mode-context"
import { motion } from "framer-motion"
import { Check, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useLocale } from "next-intl"

export default function LambordiAutoPage() {
  const t = useTranslations("ecosystemPage")
  const { isDarkMode } = useDarkMode()
  const locale = useLocale()

  const companies = t.raw("companies") as { title: string; description: string; image: string; color: string; features: string[]; cta: string; }[]
  // Find Lambordi Auto info (usually index 1, but let's search by title or just use the first match)
  const lambordiAutoInfo = companies.find(c => c.title.toLowerCase().includes("auto")) || companies[1]

  return (
    <>
      <Header />
      <main className="relative min-h-screen pt-24 pb-16 flex flex-col">
        {/* Background */}
        <div
          className="fixed inset-0 -z-20 transition-colors duration-500"
          style={{
            background: isDarkMode
              ? "radial-gradient(ellipse at top, #060418 0%, #020108 100%)"
              : "radial-gradient(ellipse at top, #faf9ff 0%, #ffffff 100%)",
          }}
        />

        <div className="container mx-auto px-6 mb-8 mt-8">
          <Link 
            href={`/${locale}/ecosystem#companies`}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Ecosystem
          </Link>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Left Info Panel */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 space-y-6"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                {lambordiAutoInfo?.title || "Lambordi Auto"}
              </h1>
              
              <div 
                className="w-16 h-1 rounded-full mb-6"
                style={{ backgroundColor: lambordiAutoInfo?.color || "#A3E635" }}
              />

              <p className="text-foreground/80 text-lg leading-relaxed">
                {lambordiAutoInfo?.description}
              </p>

              <div className="pt-4">
                <h3 className="font-semibold text-foreground mb-4 uppercase tracking-wider text-sm">Key Features</h3>
                <ul className="space-y-3">
                  {lambordiAutoInfo?.features?.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: `${lambordiAutoInfo.color}20` }}
                      >
                        <Check className="w-3 h-3" style={{ color: lambordiAutoInfo.color }} />
                      </div>
                      <span className="text-foreground/80 font-medium text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Iframe Panel (FF VR Experience) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 relative rounded-3xl overflow-hidden border shadow-2xl h-[600px] lg:h-[800px]"
              style={{
                borderColor: isDarkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
                boxShadow: isDarkMode ? "0 20px 60px -20px rgba(0,0,0,0.8)" : "0 20px 60px -20px rgba(0,0,0,0.2)",
              }}
            >
              {/* Overlay for loading indicator if needed, but iframe handles it */}
              <iframe 
                src="https://vr.ff.com/us/" 
                title="Lambordi Auto VR Experience"
                className="w-full h-full border-0"
                allow="xr-spatial-tracking; vr; gyroscope; accelerometer; fullscreen; autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
