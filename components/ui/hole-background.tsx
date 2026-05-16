"use client";

/**
 * HoleBackground
 * Reimplemented to match the official animate-ui API:
 *   npx shadcn@latest add @animate-ui/components-backgrounds-hole
 *
 * Props:
 *   strokeColor?       string                    default: "#737373"
 *   numberOfLines?     number                    default: 50
 *   numberOfDiscs?     number                    default: 50
 *   particleRGBColor?  [number, number, number]  default: [255,255,255]
 *   ...props           React.ComponentProps<"div">
 *
 * Just pass strokeColor + particleRGBColor from parent based on isDarkMode.
 */

import { useEffect, useRef, useCallback, ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  life: number;
  maxLife: number;
}

interface HoleBackgroundProps extends ComponentProps<"div"> {
  strokeColor?: string;
  numberOfLines?: number;
  numberOfDiscs?: number;
  particleRGBColor?: [number, number, number];
}

export function HoleBackground({
  strokeColor = "#737373",
  numberOfLines = 50,
  numberOfDiscs = 50,
  particleRGBColor = [255, 255, 255],
  className,
  ...props
}: HoleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);

  // Keep latest prop values accessible inside the RAF loop without re-creating it
  const strokeRef = useRef(strokeColor);
  const colorRef = useRef(particleRGBColor);
  const linesRef = useRef(numberOfLines);
  const discsRef = useRef(numberOfDiscs);

  useEffect(() => {
    strokeRef.current = strokeColor;
  }, [strokeColor]);
  useEffect(() => {
    colorRef.current = particleRGBColor;
  }, [particleRGBColor]);
  useEffect(() => {
    linesRef.current = numberOfLines;
  }, [numberOfLines]);
  useEffect(() => {
    discsRef.current = numberOfDiscs;
  }, [numberOfDiscs]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const t = (timeRef.current += 0.008);

    const sc = strokeRef.current;
    const rgb = colorRef.current;
    const nL = linesRef.current;
    const nD = discsRef.current;

    // Mouse-following hole centre
    const hx = cx + (mouseRef.current.x - cx) * 0.06;
    const hy = cy + (mouseRef.current.y - cy) * 0.06;

    ctx.clearRect(0, 0, W, H);

    // ── Radial lines ──
    for (let i = 0; i < nL; i++) {
      const angle = (i / nL) * Math.PI * 2 + t * 0.3;
      const innerR = 30 + Math.sin(t + i * 0.4) * 12;
      const outerR = Math.hypot(W, H) * 0.65;
      const alpha = 0.12 + 0.22 * Math.abs(Math.sin(t * 0.5 + i * 0.3));

      ctx.beginPath();
      ctx.moveTo(hx + Math.cos(angle) * innerR, hy + Math.sin(angle) * innerR);
      ctx.lineTo(hx + Math.cos(angle) * outerR, hy + Math.sin(angle) * outerR);
      ctx.strokeStyle = sc;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }

    // ── Concentric discs ──
    for (let i = 0; i < nD; i++) {
      const progress = i / nD;
      const baseR = progress * Math.hypot(W, H) * 0.55;
      const r =
        baseR + Math.sin(t * 1.2 - progress * Math.PI * 3) * (baseR * 0.04);
      const scaleY = 0.38 + progress * 0.62;
      const alpha =
        0.05 + 0.17 * (1 - progress) * Math.abs(Math.sin(t * 0.8 + i));

      ctx.save();
      ctx.translate(hx, hy);
      ctx.scale(1, scaleY);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = sc;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();
    }

    // ── Hole centre glow ──
    const glowR = 40 + Math.sin(t * 2) * 8;
    const grad = ctx.createRadialGradient(hx, hy, 0, hx, hy, glowR);
    grad.addColorStop(0, `rgba(${rgb.join(",")},0.14)`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(hx, hy, glowR, 0, Math.PI * 2);
    ctx.fill();

    // ── Particles ──
    if (Math.random() < 0.35) {
      const a = Math.random() * Math.PI * 2;
      const r = 28 + Math.random() * 20;
      particlesRef.current.push({
        x: hx + Math.cos(a) * r,
        y: hy + Math.sin(a) * r,
        vx: Math.cos(a) * (0.8 + Math.random() * 1.4),
        vy: Math.sin(a) * (0.8 + Math.random() * 1.4),
        radius: 0.8 + Math.random() * 1.6,
        opacity: 0.7 + Math.random() * 0.3,
        life: 0,
        maxLife: 80 + Math.random() * 120,
      });
    }

    particlesRef.current = particlesRef.current.filter((p) => {
      p.life++;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.99;
      p.vy *= 0.99;
      ctx.globalAlpha = p.opacity * (1 - p.life / p.maxLife);
      ctx.fillStyle = `rgb(${rgb.join(",")})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      return p.life < p.maxLife;
    });

    ctx.globalAlpha = 1;
    rafRef.current = requestAnimationFrame(draw);
  }, []); // stable — reads props via refs

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const p = canvas.parentElement;
      if (!p) return;
      canvas.width = p.offsetWidth;
      canvas.height = p.offsetHeight;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    window.addEventListener("mousemove", onMouse);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouse);
    };
  }, [draw]);

  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden pointer-events-none",
        className,
      )}
      {...props}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
