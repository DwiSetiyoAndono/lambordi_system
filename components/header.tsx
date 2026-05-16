"use client";

import type React from "react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Moon, Sun, Globe, ChevronDown, Sparkles } from "lucide-react";
import { useDarkMode } from "@/contexts/dark-mode-context";
import { useSidebar } from "@/contexts/sidebar-context";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { openSidebar } = useSidebar();

  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close language menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { nameKey: "nav.about", href: "/about" },
    { nameKey: "nav.ecosystem", href: "/ecosystem" },
    { nameKey: "nav.services", href: "/services" },
    { nameKey: "nav.products", href: "/products" },
  ];

  const languages = [
    { code: "id", name: "Indonesia", flagUrl: "https://flagcdn.com/w20/id.png" },
    { code: "en", name: "English", flagUrl: "https://flagcdn.com/w20/us.png" },
    { code: "zh", name: "中文", flagUrl: "https://flagcdn.com/w20/cn.png" },
  ];

  const currentLang = languages.find(l => l.code === locale) || languages[0];

  const getLocalizedPath = (targetLocale: string) => {
    return `/${targetLocale}${pathname.replace(/^\/(id|en|zh)/, "")}`;
  };

  // Theme-based styles
  const headerBg = scrolled
    ? isDarkMode
      ? "bg-[#050308]/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
      : "bg-white/80 backdrop-blur-2xl border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
    : isDarkMode
      ? "bg-[#050308]/50 backdrop-blur-lg border border-transparent"
      : "bg-white/50 backdrop-blur-lg border border-transparent";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 lg:px-8 py-3">
      <div className={cn(
        "mx-auto max-w-7xl rounded-2xl transition-all duration-300",
        headerBg
      )}>
        <div className="flex items-center justify-between px-6 py-3">
          
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center group">
            <span className="font-extrabold text-2xl tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/50 transition-transform group-hover:scale-105 duration-500">
              Lambordi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <nav className="flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = pathname.endsWith(item.href);
                return (
                  <Link
                    key={item.nameKey}
                    href={`/${locale}${item.href}`}
                    className={cn(
                      "text-[13px] font-semibold tracking-wider uppercase transition-colors relative group",
                      isActive ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                    )}
                  >
                    {t(item.nameKey)}
                    <span className={cn(
                      "absolute -bottom-1 left-0 h-[1.5px] transition-all duration-300",
                      isActive ? "w-full" : "w-0 group-hover:w-full",
                      isDarkMode ? "bg-white" : "bg-black"
                    )} />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              {/* Language Switcher */}
              <div className="relative" ref={langMenuRef}>
                <button
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/10 hover:bg-foreground/5 transition-all"
                >
                  <img src={currentLang.flagUrl} alt={currentLang.code} className="w-4 h-auto rounded-[1px]" />
                  <span className="text-[11px] font-bold uppercase tracking-tight">{currentLang.code}</span>
                  <ChevronDown className={cn("h-3 w-3 text-foreground/50 transition-transform", langMenuOpen && "rotate-180")} />
                </button>

                {langMenuOpen && (
                  <div className={cn(
                    "absolute right-0 mt-3 w-48 rounded-2xl border backdrop-blur-xl shadow-2xl py-2 z-50 overflow-hidden",
                    isDarkMode ? "bg-[#0a0514]/90 border-white/10" : "bg-white/90 border-black/5"
                  )}>
                    {languages.map((lang) => (
                      <Link
                        key={lang.code}
                        href={getLocalizedPath(lang.code)}
                        onClick={() => setLangMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-5 py-3 text-[13px] transition-colors",
                          locale === lang.code
                            ? isDarkMode ? "bg-white/10 text-white font-bold" : "bg-black/5 text-black font-bold"
                            : "hover:bg-foreground/5 text-foreground/70"
                        )}
                      >
                        <img src={lang.flagUrl} alt={lang.code} className="w-5 h-auto rounded-[2px] shadow-sm" />
                        <span className="font-medium">{lang.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Simple Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className={cn(
                  "p-2 rounded-full transition-all duration-300 border active:scale-90",
                  isDarkMode 
                    ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20" 
                    : "bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100"
                )}
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              {/* Tanya AI Button */}
              <button
                onClick={openSidebar}
                className={cn(
                  "flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg",
                  isDarkMode 
                    ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/20" 
                    : "bg-indigo-500 text-white hover:bg-indigo-600 shadow-indigo-500/20"
                )}
              >
                <Sparkles size={14} />
                <span>{t("nav.ask_ai") || "Tanya AI"}</span>
              </button>

              {/* CTA Button */}
              <a
                href="#contact"
                className="ml-1 rounded-full bg-foreground px-6 py-2 text-[13px] font-semibold text-background hover:scale-105 transition-all shadow-lg"
              >
                {t("nav.contact")}
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={openSidebar}
              className={cn(
                "p-2 rounded-full border transition-all active:scale-95",
                isDarkMode 
                  ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-400" 
                  : "border-indigo-200 bg-indigo-50 text-indigo-600"
              )}
            >
              <Sparkles size={20} />
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full border border-foreground/10 hover:bg-foreground/5"
            >
              {isDarkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full border border-foreground/10 hover:bg-foreground/5"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className={cn(
          "lg:hidden border-t absolute top-full left-0 right-0 w-full backdrop-blur-3xl shadow-2xl",
          isDarkMode ? "bg-[#050308]/95 border-white/10" : "bg-white/95 border-black/5"
        )}>
          <div className="px-6 py-6 flex flex-col gap-6">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = pathname.endsWith(item.href);
                return (
                  <Link
                    key={item.nameKey}
                    href={`/${locale}${item.href}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "text-lg font-bold tracking-wide transition-colors",
                      isActive ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                    )}
                  >
                    {t(item.nameKey)}
                  </Link>
                );
              })}
            </nav>

            <div className="h-px w-full bg-foreground/10" />

            <div className="flex flex-col gap-4">
              <p className="text-xs font-bold tracking-widest uppercase text-foreground/40">Language</p>
              <div className="flex gap-4">
                {languages.map((lang) => (
                  <Link
                    key={lang.code}
                    href={getLocalizedPath(lang.code)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-center p-3 rounded-xl border text-2xl transition-all",
                      locale === lang.code
                        ? "border-foreground/50 bg-foreground/5"
                        : "border-transparent opacity-50 hover:opacity-100"
                    )}
                  >
                    <img src={lang.flagUrl} alt={lang.code} className="w-8 h-auto rounded shadow-sm" />
                  </Link>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openSidebar();
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white mt-4 shadow-lg shadow-indigo-500/20"
            >
              <Sparkles size={18} />
              <span>{t("nav.ask_ai") || "Tanya AI"}</span>
            </button>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center rounded-xl bg-foreground px-6 py-4 text-sm font-bold text-background mt-2"
            >
              {t("nav.contact")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
