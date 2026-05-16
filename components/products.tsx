"use client"

import { ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

const products = [
  {
    title: "SMART BUSINESS SOLUTION (RASIO AI)",
    description:
      "Produk unggulan dari Rasio AI untuk meningkatkan profitabilitas dan efisiensi operasional secara terukur. Kami membantu Anda mengotomasi proses bisnis yang kompleks melalui analisa data cerdas.",
    features: [
      "AI Chatbot & Marketing Assistant",
      "Sales Prediction & Data Analyzer",
      "Smart Automation Workflow",
    ],
    cta: "Mulai Sekarang",
    href: "#contact",
    color: "#0066FF",
  },
  {
    title: "ACADEMIC TRANSFORMATION",
    description:
      "Transformasi institusi pendidikan dengan teknologi AI yang dirancang untuk sekolah dan kampus. Membantu meningkatkan kualitas pembelajaran dengan sistem personalisasi dan otomatisasi akademik.",
    features: [
      "AI Learning Assistant & Essay Checker",
      "Auto Quiz Generator",
      "Smart LMS & Personalized Engine",
    ],
    cta: "Lihat Platform",
    href: "#contact",
    color: "#FF6B35",
  },
  {
    title: "SOCIAL MEDIA MANAGEMENT",
    description:
      "Kelola brand Anda secara profesional di semua platform digital. Strategi konten berbasis data, jadwal posting otomatis, dan laporan performa yang akurat untuk menghasilkan leads terukur.",
    features: [
      "Content Planner Pro & Caption AI",
      "Auto Scheduler & Insight Analytics",
      "Ads Performance Tracker",
    ],
    cta: "Kelola Brand Anda",
    href: "#contact",
    color: "#FF69B4",
  },
  {
    title: "BLOCKCHAIN SOLUTION",
    description:
      "Keamanan transaksi dan transparansi data dengan teknologi blockchain generasi baru. Dari smart contract sampai supply chain — semua tercatat, semua terpercaya, dan aman.",
    features: [
      "Smart Contract & Token Dashboard",
      "NFT Marketplace System",
      "Wallet & Supply Chain Integration",
    ],
    cta: "Eksplorasi Solusi",
    href: "#contact",
    color: "#A3E635",
  },
  {
    title: "SOFTWARE DEVELOPMENT",
    description:
      "Bangun sistem custom yang sesuai kebutuhan bisnis Anda. Website, aplikasi mobile, CRM, ERP — kami tangani dari nol sampai menjadi sistem manajemen bisnis modern.",
    features: [
      "Website Builder & Mobile App",
      "CRM System & ERP Dashboard",
      "API Integration Hub",
    ],
    cta: "Diskusi Proyek",
    href: "#contact",
    color: "#8B5CF6",
  },
]

export default function Products() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleItems((prev) => [...new Set([...prev, index])])
            }
          })
        },
        { threshold: 0.2, rootMargin: "0px 0px -100px 0px" },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section id="products" className="py-20 px-6 bg-card">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <h2 className="font-bold text-foreground mb-12 text-3xl md:text-5xl">Solusi Produk</h2>

        {/* Products List */}
        <div className="space-y-16">
          {products.map((product, index) => (
            <div
              key={index}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              className={`grid lg:grid-cols-2 gap-8 items-start transition-all duration-700 ${
                visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Content - alternating sides */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                  {product.title}
                </h3>

                <p className="text-foreground/70 mb-6 leading-relaxed">
                  {product.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={product.href}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground hover:opacity-90 transition-opacity"
                >
                  {product.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Visual placeholder with gradient */}
              <div 
                className={`relative rounded-3xl min-h-[300px] flex items-center justify-center overflow-hidden ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                {/* Background color */}
                <div 
                  className="absolute inset-0"
                  style={{ backgroundColor: product.color }}
                />
                {/* Radial glow effect */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(circle at center, rgba(255,255,255,0.3) 0%, transparent 70%)`,
                  }}
                />
                {/* Coming Soon text */}
                <span className="relative z-10 text-white text-2xl md:text-3xl font-bold tracking-wide">
                  Coming Soon
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
