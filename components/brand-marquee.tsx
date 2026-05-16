"use client"

import { Marquee } from "@/components/ui/marquee"
import { useDarkMode } from "@/contexts/dark-mode-context"
import { cn } from "@/lib/utils"

export default function BrandMarquee() {
  const { isDarkMode } = useDarkMode()

  return (
    <div className={cn("overflow-hidden", isDarkMode ? "bg-[#050308]" : "bg-white")}>
      <Marquee 
        text="LAMBORDI ECOSYSTEM • AI INNOVATION • FUTURE TECHNOLOGY • WEB3 SOLUTIONS • INTEGRATED INTELLIGENCE • "
        fontSize="xl"
        repeat={6}
        duration={40}
        className="opacity-60 hover:opacity-100 transition-opacity duration-700 py-10"
      />
    </div>
  )
}
