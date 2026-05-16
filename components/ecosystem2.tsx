"use client"

import * as React from "react"
import { motion, Transition, AnimatePresence } from "framer-motion"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"

// ─── Tambah item ekosistem di sini ────────────────────────────────────────────
const ecosystems = [
  {
    label: "Lambordistudio",
    tag: "Konstruksi & Arsitektur",
    desc: "Konstruksi interior dan arsitektur prestisius dengan dukungan AI untuk manajemen proyek yang presisi.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80",
  },
  {
    label: "Lambordi Auto",
    tag: "Otomotif Luxury",
    desc: "Kurasi kendaraan luxury dan supercar dengan sistem valuasi AI yang transparan dan akurat.",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=80",
  },
  {
    label: "Rasio AI",
    tag: "Teknologi & Data",
    desc: "Pusat inovasi AI untuk analisis data, otomasi proses bisnis, dan optimasi strategi digital.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=80",
  },
]

// ─── Types ────────────────────────────────────────────────────────────────────

interface EcosystemItem {
  label: string
  tag: string
  desc: string
  image: string
}

interface AnimatedCharProps {
  ch: string
  isActive: boolean
  index: number
}

interface NavItemProps {
  item: EcosystemItem
  isActive: boolean
  onHover: () => void
  isDark: boolean
}

interface EcosystemCardProps {
  item: EcosystemItem
  isActive: boolean
}

// ─── Clip-path variants ───────────────────────────────────────────────────────

const clipPathVariants = {
  visible: { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
  hidden:  { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)" },
}

// ─── AnimatedChar ─────────────────────────────────────────────────────────────

function AnimatedChar({ ch, isActive, index }: AnimatedCharProps) {
  const transition: Transition = {
    delay: index * 0.022,
    duration: 0.3,
    ease: "easeOut",
  }

  const display = ch === " " ? "\u00A0" : ch

  return (
    <span className="relative inline-block overflow-hidden leading-none">
      <motion.span
        className="inline-block"
        style={{ opacity: isActive ? 1 : 0.25 }}
        animate={isActive ? { y: "-110%" } : { y: "0%" }}
        transition={transition}
      >
        {display}
      </motion.span>
      <motion.span
        className="absolute left-0 top-0 inline-block"
        initial={{ y: "110%" }}
        animate={isActive ? { y: "0%" } : { y: "110%" }}
        transition={transition}
      >
        {display}
      </motion.span>
    </span>
  )
}

// ─── NavItem ──────────────────────────────────────────────────────────────────

function NavItem({ item, isActive, onHover, isDark }: NavItemProps) {
  return (
    <li
      onMouseEnter={onHover}
      className="flex cursor-default select-none overflow-hidden py-1"
      style={{
        fontSize: "clamp(1.8rem, 3.2vw, 3rem)",
        fontWeight: 800,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        lineHeight: 1.15,
        // Sesuaikan warna teks dengan dark/light mode
        color: isActive
          ? (isDark ? "#ffffff" : "#1a1a18")
          : (isDark ? "rgba(255,255,255,0.28)" : "#c2bfb8"),
        transition: "color 0.2s",
      }}
    >
      {item.label.split("").map((ch, i) => (
        <AnimatedChar key={`${ch}-${i}`} ch={ch} isActive={isActive} index={i} />
      ))}
    </li>
  )
}

// ─── EcosystemCard ────────────────────────────────────────────────────────────

function EcosystemCard({ item, isActive }: EcosystemCardProps) {
  const cardTransition: Transition = {
    ease: "easeOut",
    duration: 0.8,
  }

  return (
    <motion.div
      className="absolute inset-0 rounded-3xl overflow-hidden"
      variants={clipPathVariants}
      animate={isActive ? "visible" : "hidden"}
      transition={cardTransition}
    >
      <img
        src={item.image}
        alt={item.label}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <p
          className="mb-2"
          style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", opacity: 0.6 }}
        >
          {item.tag}
        </p>
        <h3
          className="mb-2 font-bold"
          style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.9rem)" }}
        >
          {item.label}
        </h3>
        <p style={{ fontSize: 14, opacity: 0.72, lineHeight: 1.6, maxWidth: 360 }}>
          {item.desc}
        </p>
      </div>
    </motion.div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function EcosystemHoverSlider() {
  const [active, setActive] = React.useState(0)
  const { isDarkMode } = useDarkMode()

  return (
    <section
      className="w-full overflow-hidden relative"
      style={{
        minHeight: "100svh",
        // Background galaxy dari Kode 2
        background: isDarkMode
          ? "radial-gradient(ellipse 90% 80% at 50% 20%, #0d0b2e 0%, #060418 45%, #020108 100%)"
          : "radial-gradient(ellipse 90% 80% at 50% 20%, #f5f3ff 0%, #faf9ff 50%, #ffffff 100%)",
        transition: "background 0.5s",
      }}
    >
      {/* ── GalaxyRoomCanvas (3D warp stars + parallax + nebulae) ── */}
      <GalaxyRoomCanvas isDark={isDarkMode} className="opacity-100" mouseParallax={true} />

      {/* ── Rotating aurora conic rings ── */}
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

      {/* ── Horizontal galaxy scan beam ── */}
      <motion.div
        className="absolute inset-x-0 pointer-events-none"
        style={{
          height: "1px",
          background: isDarkMode
            ? "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.30) 30%, rgba(168,85,247,0.40) 50%, rgba(99,102,241,0.30) 70%, transparent 100%)"
            : "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.25) 25%, rgba(139,92,246,0.35) 50%, rgba(99,102,241,0.25) 75%, transparent 100%)",
        }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
      />

      {/* ── Galaxy grid overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDarkMode
            ? "linear-gradient(rgba(99,102,241,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.035) 1px, transparent 1px)"
            : "linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Readability overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDarkMode
            ? "rgba(2,1,8,0.42)"
            : "rgba(255,255,255,0.45)",
        }}
      />

      {/* ── Konten Utama (z-10 agar di atas semua layer bg) ── */}
      <div
        className="relative z-10 w-full"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 5vw, 6rem)",
          padding: "clamp(2rem, 6vw, 6rem)",
          alignItems: "center",
          minHeight: "100svh",
        }}
      >
        {/* ── Kiri: Judul + Navigasi ── */}
        <div>
          <h2
            className="font-bold"
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.4rem)",
              lineHeight: 1.2,
              marginBottom: "clamp(1.5rem, 3vw, 3rem)",
              // Sesuaikan warna heading dengan dark/light mode
              color: isDarkMode ? "rgba(255,255,255,0.55)" : "rgba(15,10,30,0.55)",
            }}
          >
            Ekosistem<br />Kami
          </h2>

          <ul className="list-none m-0 p-0">
            {ecosystems.map((item, i) => (
              <NavItem
                key={item.label}
                item={item}
                isActive={active === i}
                onHover={() => setActive(i)}
                isDark={isDarkMode}
              />
            ))}
          </ul>
        </div>

        {/* ── Kanan: Card stack ── */}
        <div
          className="relative"
          style={{ height: "clamp(440px, 68vh, 720px)", borderRadius: 24, overflow: "hidden" }}
        >
          {ecosystems.map((item, i) => (
            <EcosystemCard key={item.label} item={item} isActive={active === i} />
          ))}
        </div>
      </div>
    </section>
  )
}