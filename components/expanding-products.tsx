"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ProductItem {
  title: string
  description: string
  pricing: string
  color: string
  cta: string
  icon: React.ElementType
}

export default function ExpandingProducts({ products }: { products: ProductItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="flex flex-col md:flex-row w-full h-[600px] gap-4">
      {products.map((product, index) => {
        const isActive = activeIndex === index
        const Icon = product.icon

        return (
          <motion.div
            key={index}
            className={cn(
              "relative flex-1 overflow-hidden rounded-[2rem] cursor-pointer transition-all duration-500 ease-in-out border border-white/5",
              isActive ? "flex-[3] md:flex-[4] shadow-2xl" : "flex-[1] hover:bg-white/5"
            )}
            onClick={() => setActiveIndex(index)}
            layout
            style={{
              background: isActive
                ? `linear-gradient(145deg, ${product.color}20, ${product.color}05, rgba(2,1,8,0.9))`
                : `rgba(255,255,255,0.03)`,
              boxShadow: isActive ? `0 20px 60px -20px ${product.color}40` : "none",
            }}
          >
            {/* Subtle Glow Background */}
            {isActive && (
              <motion.div
                layoutId={`glow-${index}`}
                className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[80px] opacity-30"
                style={{ backgroundColor: product.color }}
              />
            )}

            <div className="flex flex-col h-full p-6 lg:p-8">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 border border-white/10"
                  style={{ 
                    backgroundColor: isActive ? `${product.color}30` : 'rgba(255,255,255,0.05)',
                    color: isActive ? product.color : 'rgba(255,255,255,0.4)',
                    borderColor: isActive ? `${product.color}50` : 'rgba(255,255,255,0.1)'
                  }}
                >
                  <Icon size={24} strokeWidth={isActive ? 2 : 1.5} />
                </div>
                
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex-1"
                    >
                      <span className="text-xs font-bold uppercase tracking-widest text-foreground/70" style={{ color: product.color }}>
                        {product.pricing}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Collapsed State Title (Vertical text or just icon) */}
              {!isActive && (
                <div className="flex-1 flex items-end pb-4 opacity-70">
                  <h3 className="text-white text-lg font-bold truncate origin-bottom-left -rotate-90 translate-y-full whitespace-nowrap">
                    {product.title}
                  </h3>
                </div>
              )}

              {/* Expanded State Content */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col flex-1"
                  >
                    <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
                      {product.title}
                    </h3>
                    
                    <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
                      {product.description}
                    </p>
                    
                    <div className="mt-auto">
                      <Link
                        href="#contact"
                        className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition-all hover:opacity-90 w-fit group"
                        style={{ 
                          backgroundColor: product.color,
                          boxShadow: `0 4px 14px -4px ${product.color}`
                        }}
                      >
                        {product.cta}
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
