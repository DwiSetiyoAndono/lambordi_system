'use client';

import { Suspense, lazy, useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
}

const AI_MODELS = [
  { name: 'OpenAI', image: '/hero/gpt.webp', color: '#74aa9c' },
  { name: 'Gemini', image: '/hero/gemini.webp', color: '#4285F4' },
  { name: 'Claude', image: '/hero/claude.webp', color: '#D97757' },
  { name: 'Grok', image: '/hero/grok.webp', color: '#ffffff' },
  { name: 'Perplexity', image: '/hero/perplexity.webp', color: '#20B2AA' },
];

function InteractiveIcon({ image, name, color, mousePos }: { image: string, name: string, color: string, mousePos: { x: number, y: number } }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const dist = Math.sqrt(Math.pow(mousePos.x - centerX, 2) + Math.pow(mousePos.y - centerY, 2));
    
    if (dist < 60) {
      setIsVisible(true);
      controls.start({
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        transition: { duration: 0.3 }
      });
    } else {
      controls.start({
        opacity: 0.1,
        scale: 0.8,
        filter: "blur(4px)",
        transition: { duration: 1 }
      });
    }
  }, [mousePos]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial={{ opacity: 0.05, scale: 0.8, filter: "blur(6px)" }}
      className="w-14 h-14 relative flex items-center justify-center p-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm overflow-hidden"
    >
      <Image 
        src={image} 
        alt={name} 
        fill 
        className="object-contain p-1.5"
      />
    </motion.div>
  );
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const gridIcons = useMemo(() => {
    const icons = [];
    for (let i = 0; i < 40; i++) {
      icons.push(AI_MODELS[i % AI_MODELS.length]);
    }
    return icons;
  }, []);

  return (
    <div 
      ref={containerRef}
      className={cn("relative group w-full h-full", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* CSS to hide watermark */}
      <style dangerouslySetInnerHTML={{ __html: `
        #logo, a[href*="spline.design"] { display: none !important; opacity: 0 !important; pointer-events: none !important; }
      ` }} />

      {/* Interactive Icon Grid Background */}
      <div className="absolute inset-0 z-0 overflow-hidden flex flex-wrap gap-12 p-12 items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity duration-700">
        {gridIcons.map((item, i) => (
          <InteractiveIcon 
            key={i} 
            image={item.image} 
            name={item.name} 
            color={item.color} 
            mousePos={mousePos} 
          />
        ))}
      </div>

      {/* Lambordi Brand Overlay (Covers Watermark) */}
      <div className="absolute bottom-2 right-2 z-40 pointer-events-auto">
        <div className="relative flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-lg border border-white/10 shadow-2xl">
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          <span className="font-black tracking-[0.2em] text-xs uppercase text-white whitespace-nowrap">
            Lambordi
          </span>
          <div className="absolute inset-[-2px] bg-slate-950 -z-10 rounded-lg" />
        </div>
      </div>

      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center bg-transparent">
            <div className="w-10 h-10 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
          </div>
        }
      >
        <div className="relative w-full h-full overflow-hidden bg-transparent">
          <div className="absolute inset-[-1px] scale-[1.03] origin-center">
            <Spline
              scene={scene}
              className="z-10 w-full h-full" 
              onLoad={(spline) => {
                const hideLogo = () => {
                  try {
                    const allElements = document.querySelectorAll('*');
                    allElements.forEach(el => {
                      if (el.shadowRoot) {
                        const logo = el.shadowRoot.querySelector('#logo') || el.shadowRoot.querySelector('a[href*="spline.design"]');
                        if (logo) (logo as HTMLElement).style.display = 'none';
                      }
                    });
                    const logo = document.getElementById('logo') || document.querySelector('a[href*="spline.design"]');
                    if (logo) (logo as HTMLElement).style.display = 'none';
                  } catch (e) {}
                };
                hideLogo();
                setTimeout(hideLogo, 500);
                setTimeout(hideLogo, 1500);
                setTimeout(hideLogo, 3000);
              }}
            />
          </div>

          {/* <div className="absolute inset-0 z-20 pointer-events-none">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-950 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-950 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-950 to-transparent" />
          </div> */}
        </div>
      </Suspense>
    </div>
  );
}