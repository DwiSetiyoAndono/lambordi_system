"use client"

import Link from "next/link"
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react"
import { useDarkMode } from "@/contexts/dark-mode-context"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"
import BrandMarquee from "./brand-marquee"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { isDarkMode } = useDarkMode()
  const t = useTranslations("footer")
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  const ecosystemLinks = t.raw("ecosystem.links") as any[]
  const servicesLinks = t.raw("services.links") as any[]
  const companyLinks = t.raw("company.links") as any[]

  return (
   <>
    <footer 
      className={cn(
        "relative overflow-hidden transition-colors duration-500 rounded-t-[3rem] border-t",
        isDarkMode 
          ? "bg-[#050308]/80 backdrop-blur-3xl border-white/10" 
          : "bg-white/90 backdrop-blur-3xl border-black/5"
      )}
    >
      {/* Galaxy Glow Effects */}
      {isDarkMode && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-indigo-500/5 rounded-[100%] blur-[120px]" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/15 rounded-full blur-[100px]" />
        </div>
      )}

      <div className="mx-auto max-w-screen-xl px-6 pt-16 pb-8 sm:px-10 lg:px-16 lg:pt-24 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          {/* Brand Info */}
          <div>
            <div className="flex justify-center gap-3 sm:justify-start items-center">
              <span className="font-extrabold text-2xl tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/50 transition-transform group-hover:scale-105 duration-500">
              Lambordi
            </span>
            </div>

            <p className="text-foreground/60 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left font-medium">
              {t("description")}
            </p>

            <ul className="mt-8 flex justify-center gap-4 sm:justify-start">
              <li>
                <a
                  href="https://linkedin.com/company/lambordi"
                  target="_blank"
                  rel="nofollow noopener"
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full transition-all",
                    isDarkMode ? "bg-white/5 hover:bg-white/10" : "bg-black/5 hover:bg-black/10"
                  )}
                >
                  <Linkedin className="size-4 text-foreground/80" />
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/lambordi"
                  target="_blank"
                  rel="nofollow noopener"
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full transition-all",
                    isDarkMode ? "bg-white/5 hover:bg-white/10" : "bg-black/5 hover:bg-black/10"
                  )}
                >
                  <Twitter className="size-4 text-foreground/80" />
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/lambordi"
                  target="_blank"
                  rel="nofollow noopener"
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full transition-all",
                    isDarkMode ? "bg-white/5 hover:bg-white/10" : "bg-black/5 hover:bg-black/10"
                  )}
                >
                  <Instagram className="size-4 text-foreground/80" />
                </a>
              </li>
            </ul>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-2">
            
            <div className="text-center sm:text-left">
              <p className="text-lg font-bold text-foreground">{t("ecosystem.title")}</p>
              <ul className="mt-8 space-y-4 text-sm font-medium">
                {ecosystemLinks?.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="text-foreground/60 hover:text-primary hover:translate-x-1 inline-block transition-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-bold text-foreground">{t("services.title")}</p>
              <ul className="mt-8 space-y-4 text-sm font-medium">
                {servicesLinks?.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="text-foreground/60 hover:text-primary hover:translate-x-1 inline-block transition-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left col-span-2 sm:col-span-1">
              <p className="text-lg font-bold text-foreground">{t("company.title")}</p>
              <ul className="mt-8 space-y-4 text-sm font-medium flex flex-col items-center sm:items-start">
                {companyLinks?.map((link, idx) => {
                  const isContact = link.href.includes("contact")
                  return (
                    <li key={idx}>
                      <Link
                        href={link.href}
                        className={cn(
                          "group flex justify-center gap-2 sm:justify-start items-center hover:translate-x-1 transition-all text-foreground/60 hover:text-primary"
                        )}
                      >
                        <span>{link.label}</span>
                        {isContact && (
                          <span className="relative flex size-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                            <span className="relative inline-flex size-2 rounded-full bg-blue-500" />
                          </span>
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className={cn(
          "mt-16 border-t pt-8 text-sm font-medium",
          isDarkMode ? "border-white/10" : "border-black/10"
        )}>
          <div className="flex flex-col sm:flex-row sm:justify-between items-center text-center sm:text-left gap-4">
            <p className="text-foreground/50">
              &copy; {currentYear} Lambordi. {t("copyright")}
            </p>

            <div className="flex gap-6 text-foreground/50">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                {t("privacy")}
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                {t("terms")}
              </Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
    <BrandMarquee />
   </>
  )
}
