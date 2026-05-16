"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const pillars = [
  {
    id: 1,
    title: "Smart Business Solution",
    subtitle: "Business Intelligence & Automation",
    description: "Solusi berbasis data dan AI untuk membantu bisnis membuat keputusan lebih cerdas dan efisien.",
    color: "#0066FF",
  },
  {
    id: 2,
    title: "Academic Transformation",
    subtitle: "Future Education & Learning Tech",
    description: "Platform dan teknologi untuk transformasi pendidikan modern yang lebih interaktif.",
    color: "#FF6B35",
  },
  {
    id: 3,
    title: "Social Media Management",
    subtitle: "Social Intelligence & Digital Marketing",
    description: "Strategi dan tools untuk memaksimalkan kehadiran digital dan engagement brand Anda.",
    color: "#FF69B4",
  },
  {
    id: 4,
    title: "Blockchain Solution",
    subtitle: "Web3 & Decentralized Tech",
    description: "Implementasi teknologi blockchain untuk keamanan dan transparansi bisnis.",
    color: "#A3E635",
  },
  {
    id: 5,
    title: "Software Development",
    subtitle: "Custom Development & Tech Solutions",
    description: "Pengembangan software custom yang disesuaikan dengan kebutuhan unik bisnis Anda.",
    color: "#8B5CF6",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 md:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight text-balance mb-4">
            PILAR UTAMA KAMI
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Lima pilar teknologi terintegrasi yang mendukung pertumbuhan bisnis Anda secara menyeluruh.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-[140px] md:auto-rows-[160px]">
          {/* Large Card - Smart Business Solution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="col-span-1 md:col-span-2 row-span-2 group relative overflow-hidden rounded-2xl p-6 flex flex-col justify-between"
            style={{ backgroundColor: pillars[0].color }}
          >
            <div>
              <span className="text-white/70 text-xs font-medium uppercase tracking-wider">
                {pillars[0].subtitle}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white mt-1 mb-2">
                {pillars[0].title}
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-md">
                {pillars[0].description}
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white text-sm font-semibold group-hover:gap-3 transition-all"
            >
              Pelajari Lebih Lanjut
              <ArrowRight className="w-3 h-3" />
            </a>
            {/* Decorative Elements */}
            <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          </motion.div>

          {/* Medium Card - Academic Transformation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="col-span-1 row-span-2 group relative overflow-hidden rounded-2xl p-5 flex flex-col justify-between"
            style={{ backgroundColor: pillars[1].color }}
          >
            <div>
              <span className="text-white/70 text-xs font-medium uppercase tracking-wider">
                {pillars[1].subtitle}
              </span>
              <h3 className="text-lg font-bold text-white mt-1 mb-2">
                {pillars[1].title}
              </h3>
              <p className="text-white/80 text-xs leading-relaxed">
                {pillars[1].description}
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white text-xs font-semibold group-hover:gap-3 transition-all"
            >
              Selengkapnya
              <ArrowRight className="w-3 h-3" />
            </a>
          </motion.div>

          {/* Medium Card - Social Media Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="col-span-1 row-span-2 group relative overflow-hidden rounded-2xl p-5 flex flex-col justify-between"
            style={{ backgroundColor: pillars[2].color }}
          >
            <div>
              <span className="text-white/70 text-xs font-medium uppercase tracking-wider">
                {pillars[2].subtitle}
              </span>
              <h3 className="text-lg font-bold text-white mt-1 mb-2">
                {pillars[2].title}
              </h3>
              <p className="text-white/80 text-xs leading-relaxed">
                {pillars[2].description}
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white text-xs font-semibold group-hover:gap-3 transition-all"
            >
              Selengkapnya
              <ArrowRight className="w-3 h-3" />
            </a>
          </motion.div>

          {/* Small Card - Blockchain Solution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="col-span-1 md:col-span-2 row-span-1 group relative overflow-hidden rounded-2xl p-5 flex items-center justify-between"
            style={{ backgroundColor: pillars[3].color }}
          >
            <div>
              <span className="text-foreground/60 text-xs font-medium uppercase tracking-wider">
                {pillars[3].subtitle}
              </span>
              <h3 className="text-base font-bold text-foreground mt-1">
                {pillars[3].title}
              </h3>
            </div>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 text-foreground text-xs font-semibold group-hover:gap-3 transition-all"
            >
              Selengkapnya
              <ArrowRight className="w-3 h-3" />
            </a>
          </motion.div>

          {/* Small Card - Software Development */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="col-span-1 md:col-span-2 row-span-1 group relative overflow-hidden rounded-2xl p-5 flex items-center justify-between"
            style={{ backgroundColor: pillars[4].color }}
          >
            <div>
              <span className="text-white/70 text-xs font-medium uppercase tracking-wider">
                {pillars[4].subtitle}
              </span>
              <h3 className="text-base font-bold text-white mt-1">
                {pillars[4].title}
              </h3>
            </div>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 text-white text-xs font-semibold group-hover:gap-3 transition-all"
            >
              Selengkapnya
              <ArrowRight className="w-3 h-3" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
