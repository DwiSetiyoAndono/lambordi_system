"use client"

import * as React from "react"
import { motion, Transition } from "framer-motion"

// ─── Tambah item ekosistem di sini ────────────────────────────────────────────
// tambah objek baru di array ini, komponen otomatis menyesuaikan.
// Gunakan URL gambar dari domain publik atau taruh di folder /public.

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
  // Contoh menambah item baru:
  // {
  //   label: "Nama Unit",
  //   tag: "Kategori",
  //   desc: "Deskripsi singkat unit bisnis ini.",
  //   image: "/images/nama-gambar.jpg",
  // },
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
        className="inline-block opacity-25"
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

function NavItem({ item, isActive, onHover }: NavItemProps) {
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
        color: isActive ? "#1a1a18" : "#c2bfb8",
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

  return (
    <section
      className="w-full overflow-hidden"
      style={{ minHeight: "100svh", background: "#f4f1ec" }}
    >
      <div
        className="w-full"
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
            className="font-bold text-foreground"
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.4rem)",
              lineHeight: 1.2,
              marginBottom: "clamp(1.5rem, 3vw, 3rem)",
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
