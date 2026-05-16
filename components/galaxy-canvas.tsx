"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface NebulaCloud {
  x: number;
  y: number;
  rx: number;
  ry: number;
  color: string;
  alpha: number;
  driftX: number;
  driftY: number;
  phase: number;
}

const STAR_COLORS = [
  "#ffffff",
  "#c7d2fe", // indigo-200
  "#a5b4fc", // indigo-300
  "#e0e7ff", // indigo-100
  "#ddd6fe", // violet-200
  "#93c5fd", // blue-300
];

export default function GalaxyCanvas({
  isDark = true,
  className = "",
}: {
  isDark?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0,
      H = 0;
    const stars: Star[] = [];
    const shootingStars: ShootingStar[] = [];
    const nebulae: NebulaCloud[] = [];

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      buildScene();
    };

    const buildScene = () => {
      stars.length = 0;
      nebulae.length = 0;
      const count = Math.floor((W * H) / 3000);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.6 + 0.2,
          alpha: Math.random() * 0.6 + 0.3,
          speed: Math.random() * 0.04 + 0.01,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.02 + 0.008,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        });
      }
      // Nebula clouds
      const nebulaConfigs = [
        {
          xf: 0.65,
          yf: 0.3,
          rx: W * 0.3,
          ry: H * 0.25,
          color: isDark ? "99,102,241" : "139,92,246",
          alpha: isDark ? 0.07 : 0.05,
        },
        {
          xf: 0.3,
          yf: 0.7,
          rx: W * 0.25,
          ry: H * 0.2,
          color: isDark ? "168,85,247" : "99,102,241",
          alpha: isDark ? 0.06 : 0.04,
        },
        {
          xf: 0.8,
          yf: 0.65,
          rx: W * 0.2,
          ry: H * 0.18,
          color: isDark ? "59,130,246" : "139,92,246",
          alpha: isDark ? 0.05 : 0.03,
        },
      ];
      nebulaConfigs.forEach((cfg) => {
        nebulae.push({
          x: W * cfg.xf,
          y: H * cfg.yf,
          rx: cfg.rx,
          ry: cfg.ry,
          color: cfg.color,
          alpha: cfg.alpha,
          driftX: (Math.random() - 0.5) * 0.15,
          driftY: (Math.random() - 0.5) * 0.08,
          phase: Math.random() * Math.PI * 2,
        });
      });
    };

    const spawnShooting = () => {
      const angle = (Math.random() * 30 + 15) * (Math.PI / 180);
      shootingStars.push({
        x: Math.random() * W * 0.7,
        y: Math.random() * H * 0.5,
        len: Math.random() * 120 + 60,
        speed: Math.random() * 6 + 5,
        angle,
        alpha: 1,
        life: 0,
        maxLife: Math.random() * 40 + 30,
      });
    };

    let shootingTimer = 0;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      frame++;

      // Nebulae
      nebulae.forEach((n) => {
        n.phase += 0.003;
        const pulse = 1 + Math.sin(n.phase) * 0.15;
        const grad = ctx.createRadialGradient(
          n.x + n.driftX * frame * 0.1,
          n.y + n.driftY * frame * 0.1,
          0,
          n.x,
          n.y,
          n.rx * pulse,
        );
        grad.addColorStop(0, `rgba(${n.color},${n.alpha * 1.5})`);
        grad.addColorStop(0.5, `rgba(${n.color},${n.alpha})`);
        grad.addColorStop(1, `rgba(${n.color},0)`);
        ctx.save();
        ctx.scale(1, n.ry / n.rx);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(
          n.x + n.driftX * frame * 0.05,
          (n.y + n.driftY * frame * 0.05) * (n.rx / n.ry),
          n.rx * pulse,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        ctx.restore();
      });

      // Stars
      stars.forEach((s) => {
        s.twinklePhase += s.twinkleSpeed;
        const twinkle = s.alpha * (0.5 + 0.5 * Math.sin(s.twinklePhase));
        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        // Subtle glow for bigger stars
        if (s.r > 1.2) {
          const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
          glow.addColorStop(0, `rgba(165,180,252,${twinkle * 0.4})`);
          glow.addColorStop(1, "rgba(165,180,252,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Shooting stars
      shootingTimer++;
      if (shootingTimer > 180) {
        shootingTimer = 0;
        if (Math.random() < 0.6) spawnShooting();
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.life++;
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.alpha = 1 - ss.life / ss.maxLife;
        if (ss.life > ss.maxLife) {
          shootingStars.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = ss.alpha;
        const grad = ctx.createLinearGradient(
          ss.x,
          ss.y,
          ss.x - Math.cos(ss.angle) * ss.len,
          ss.y - Math.sin(ss.angle) * ss.len,
        );
        grad.addColorStop(0, "rgba(255,255,255,0.9)");
        grad.addColorStop(0.3, "rgba(165,180,252,0.5)");
        grad.addColorStop(1, "rgba(165,180,252,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(
          ss.x - Math.cos(ss.angle) * ss.len,
          ss.y - Math.sin(ss.angle) * ss.len,
        );
        ctx.stroke();
        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    draw();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
