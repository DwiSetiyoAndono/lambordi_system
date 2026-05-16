"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// Utility function if cn is not available
// import { clsx, type ClassValue } from "clsx";
// import { twMerge } from "tailwind-merge";
// function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  className?: string;
  style?: React.CSSProperties;
  title: string;
  pricing: string;
  description: string;
  color: string;
  cta: string;
  icon: React.ElementType;
  onHover?: () => void;
  onLeave?: () => void;
  isActive?: boolean;
  onTap?: () => void;
  index: number;
}

function ProductStackCard({
  className,
  style,
  title,
  pricing,
  description,
  color,
  cta,
  icon: Icon,
  onHover,
  onLeave,
  isActive,
  onTap,
  index,
}: ProductCardProps) {
  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    // Check if it's a touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
      // On mobile: first tap activates, second tap navigates
      if (!isActive) {
        e.preventDefault();
        onTap?.();
      }
      // If already active, let the link navigate normally
    }
    // On desktop: always navigate (normal link behavior)
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        ...style,
        background: `linear-gradient(145deg, ${color}20, ${color}05, rgba(2,1,8,0.9))`
      }}
      className={cn(
        "relative flex h-auto min-h-[200px] sm:min-h-[220px] w-[280px] sm:w-[420px] -skew-y-[8deg] select-none flex-col rounded-3xl border border-border/50 backdrop-blur-xl px-5 py-5 transition-all duration-700 cursor-pointer shadow-2xl",
        "dark:after:absolute dark:after:-right-1 dark:after:top-[-5%] dark:after:h-[110%] dark:after:w-[20rem] dark:after:bg-gradient-to-l dark:after:from-background dark:after:to-transparent dark:after:content-[''] dark:after:pointer-events-none",
        isActive && "ring-2 ring-primary/80 z-50",
        className
      )}
    >
      <div 
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[40px] opacity-20 pointer-events-none"
        style={{ backgroundColor: color }}
      />
      
      {/* Header */}
      <div className="flex items-start gap-4 mb-4 relative z-10">
        <div className="size-12 rounded-xl flex items-center justify-center shrink-0 border"
             style={{ backgroundColor: `${color}20`, borderColor: `${color}50`, color: color }}>
          <Icon size={24} strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-bold text-foreground text-sm sm:text-lg line-clamp-1">{title}</span>
          </div>
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider" style={{ color: color }}>
            {pricing}
          </span>
        </div>
      </div>

      {/* Content */}
      <p className="text-foreground/80 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3 relative z-10">
        {description}
      </p>

      {/* Footer */}
      <div className="mt-auto relative z-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold transition-all group-hover:gap-3" style={{ color: color }}>
          {cta} <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </div>
  );
}

interface ProductStackProps {
  products: Omit<ProductCardProps, "index">[];
}

export default function ProductStack({ products }: ProductStackProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const getCardStyle = (index: number): React.CSSProperties => {
    const focusedIndex = hoveredIndex ?? activeIndex;
    const total = products.length;
    const isFocused = focusedIndex === index;
    const focusDiff = focusedIndex !== null ? index - focusedIndex : null;
    
    // Base position in the stack (from back to front)
    // index 0 is at back, index N is at front
    let xOffset = index * 40;
    let yOffset = index * 30;
    let zIndex = index;
    
    // When a card is hovered/focused, push cards in front of it further down
    if (focusDiff !== null && focusDiff > 0) {
      xOffset += focusDiff * 30 + 50;
      yOffset += focusDiff * 30 + 60;
    }

    // Pull focused card slightly up
    if (isFocused) {
      xOffset -= 10;
      yOffset -= 20;
      zIndex = 100;
    }

    return {
      transform: `translate(${xOffset}px, ${yOffset}px)`,
      zIndex,
      position: 'absolute',
    };
  };

  const handleTap = (index: number) => {
    if (activeIndex === index) {
      // Already active, will navigate on next tap
      return;
    }
    setActiveIndex(index);
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[500px] flex items-center justify-center opacity-100 animate-in fade-in-0 duration-700 max-w-3xl mx-auto pl-10 pr-40">
      {products.map((product, index) => {
        const isFocused = (hoveredIndex ?? activeIndex) === index;
        return (
          <ProductStackCard
            key={index}
            index={index}
            {...product}
            style={getCardStyle(index)}
            className={cn(
              "before:absolute before:w-[100%] before:outline-1 before:rounded-3xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/80 grayscale-[30%] hover:before:opacity-0 before:transition-opacity before:duration-500 hover:grayscale-0 before:left-0 before:top-0",
              isFocused ? "grayscale-0 before:opacity-0" : ""
            )}
            onHover={() => setHoveredIndex(index)}
            onLeave={() => setHoveredIndex(null)}
            isActive={activeIndex === index}
            onTap={() => handleTap(index)}
          />
        );
      })}
    </div>
  );
}

export { ProductStackCard, ProductStack as Testimonials };
export type { ProductCardProps, ProductStackProps as TestimonialsProps };
