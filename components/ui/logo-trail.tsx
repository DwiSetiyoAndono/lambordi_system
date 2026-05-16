"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

const AI_LOGOS = [
  "/hero/claude.webp",
  "/hero/gemini.webp",
  "/hero/gpt.webp",
  "/hero/grok.webp",
  "/hero/perplexity.webp",
  "/hero/deepseek.webp",
]

interface LogoSpawn {
  id: number
  x: number
  y: number
  logo: string
  size: number
  rotation: number
}

interface LogoTrailProps {
  logoSize?: number
  throttleMs?: number
  fadeDuration?: number
  className?: string
}

let counter = 0

export function LogoTrail({
  logoSize = 40,
  throttleMs = 80,
  fadeDuration = 900,
  className,
}: LogoTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const lastSpawnTime = useRef(0)
  const lastPos = useRef<{ x: number; y: number } | null>(null)
  const [logos, setLogos] = useState<LogoSpawn[]>([])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const now = Date.now()
      if (now - lastSpawnTime.current < throttleMs) return

      const rect = containerRef.current?.getBoundingClientRect()
      if (!rect) return

      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      // Only spawn if mouse has moved enough
      if (lastPos.current) {
        const dx = x - lastPos.current.x
        const dy = y - lastPos.current.y
        if (Math.sqrt(dx * dx + dy * dy) < 10) return
      }

      lastPos.current = { x, y }
      lastSpawnTime.current = now

      const newLogo: LogoSpawn = {
        id: counter++,
        x,
        y,
        logo: AI_LOGOS[Math.floor(Math.random() * AI_LOGOS.length)],
        size: logoSize + Math.random() * 16 - 8, // ±8px randomness
        rotation: Math.random() * 30 - 15,
      }

      setLogos((prev) => [...prev.slice(-20), newLogo]) // cap at 20 at a time
    },
    [throttleMs, logoSize]
  )

  // Auto-clean old logos
  useEffect(() => {
    if (logos.length === 0) return
    const timer = setTimeout(() => {
      setLogos((prev) => prev.slice(1))
    }, fadeDuration + 100)
    return () => clearTimeout(timer)
  }, [logos, fadeDuration])

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-auto ${className ?? ""}`}
      onMouseMove={handleMouseMove}
    >
      <AnimatePresence>
        {logos.map((item) => (
          <motion.div
            key={item.id}
            className="absolute pointer-events-none select-none"
            style={{
              left: item.x - item.size / 2,
              top: item.y - item.size / 2,
              width: item.size,
              height: item.size,
              rotate: item.rotation,
            }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6, y: -12 }}
            transition={{
              opacity: { duration: 0.15 },
              scale: { type: "spring", stiffness: 400, damping: 20 },
              exit: { duration: fadeDuration / 1000, ease: "easeOut" },
            }}
          >
            <Image
              src={item.logo}
              alt="AI logo"
              width={item.size}
              height={item.size}
              className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
              unoptimized
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
