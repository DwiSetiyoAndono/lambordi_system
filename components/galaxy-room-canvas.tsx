"use client";

import { useEffect, useRef } from "react";

interface Star3D {
  x: number; y: number; z: number;
  px: number; py: number; // previous projected
  r: number; color: string;
  twinkle: number; twinkleSpeed: number;
}

interface DustParticle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  r: number; color: string; alpha: number;
}

interface NebulaPatch {
  cx: number; cy: number;
  rx: number; ry: number;
  color: string; alpha: number;
  driftX: number; driftY: number;
  phase: number; scalePhase: number;
}

interface ShootingStar {
  x: number; y: number;
  vx: number; vy: number;
  len: number; alpha: number;
  life: number; maxLife: number;
  color: string;
}

// In dark mode: white/pastel stars look great on dark bg
// In light mode: use saturated indigo/violet so stars are visible on light bg
const STAR_COLORS_DARK  = ["#ffffff", "#c7d2fe", "#a5b4fc", "#e0e7ff", "#ddd6fe", "#93c5fd", "#f9a8d4", "#6ee7b7"];
const STAR_COLORS_LIGHT = ["#4f46e5", "#7c3aed", "#6366f1", "#8b5cf6", "#a855f7", "#2563eb", "#db2777", "#0891b2"];

const NEBULA_COLORS_DARK  = ["99,102,241", "139,92,246", "168,85,247", "59,130,246", "236,72,153", "16,185,129"];
const NEBULA_COLORS_LIGHT = ["99,102,241", "139,92,246", "168,85,247", "79,70,229", "109,40,217", "236,72,153"];

export default function GalaxyRoomCanvas({
  isDark = true,
  className = "",
  mouseParallax = true,
}: {
  isDark?: boolean;
  className?: string;
  mouseParallax?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef  = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0, CX = 0, CY = 0;
    let frame = 0;

    /* ── Collections ── */
    const stars3D:    Star3D[]       = [];
    const dust:       DustParticle[] = [];
    const nebulae:    NebulaPatch[]  = [];
    const shooting:   ShootingStar[] = [];

    /* ── Mouse parallax ── */
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / W, y: e.clientY / H };
    };
    if (mouseParallax) window.addEventListener("mousemove", handleMouse, { passive: true });

    /* ── Build scene ── */
    const build = () => {
      W  = canvas.width  = canvas.offsetWidth;
      H  = canvas.height = canvas.offsetHeight;
      CX = W / 2; CY = H / 2;

      stars3D.length = 0;
      dust.length    = 0;
      nebulae.length = 0;

      const STAR_COLORS = isDark ? STAR_COLORS_DARK : STAR_COLORS_LIGHT;
      const count = Math.floor((W * H) / (isDark ? 2200 : 1800));
      for (let i = 0; i < count; i++) {
        stars3D.push({
          x: (Math.random() - 0.5) * W * 3,
          y: (Math.random() - 0.5) * H * 3,
          z: Math.random() * W,
          px: 0, py: 0,
          r: Math.random() * (isDark ? 1.8 : 2.2) + 0.4,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          twinkle: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.01 + Math.random() * 0.025,
        });
      }

      /* Cosmic dust — much denser in light mode for visibility */
      const dustCount = isDark ? 40 : 55;
      for (let i = 0; i < dustCount; i++) {
        dust.push({
          x: Math.random() * W, y: Math.random() * H, z: 0,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.06,
          vz: 0,
          r:  isDark ? 50 + Math.random() * 140 : 60 + Math.random() * 160,
          color: isDark
            ? NEBULA_COLORS_DARK[Math.floor(Math.random() * NEBULA_COLORS_DARK.length)]
            : NEBULA_COLORS_LIGHT[Math.floor(Math.random() * NEBULA_COLORS_LIGHT.length)],
          alpha: isDark ? 0.018 + Math.random() * 0.025 : 0.030 + Math.random() * 0.035,
        });
      }

      /* Nebula patches */
      const patches = [
        { xf: 0.20, yf: 0.25, rxf: 0.45, ryf: 0.38, ci: 0 },
        { xf: 0.75, yf: 0.60, rxf: 0.38, ryf: 0.30, ci: 1 },
        { xf: 0.55, yf: 0.80, rxf: 0.30, ryf: 0.25, ci: 2 },
        { xf: 0.85, yf: 0.20, rxf: 0.28, ryf: 0.22, ci: 3 },
        { xf: 0.10, yf: 0.70, rxf: 0.25, ryf: 0.20, ci: 4 },
      ];
      patches.forEach((p) => {
        const colors = isDark ? NEBULA_COLORS_DARK : NEBULA_COLORS_LIGHT;
        nebulae.push({
          cx: W * p.xf, cy: H * p.yf,
          rx: W * p.rxf, ry: H * p.ryf,
          color: colors[p.ci % colors.length],
          alpha: isDark ? 0.06 + Math.random() * 0.06 : 0.08 + Math.random() * 0.07,
          driftX: (Math.random() - 0.5) * 0.08,
          driftY: (Math.random() - 0.5) * 0.05,
          phase: Math.random() * Math.PI * 2,
          scalePhase: Math.random() * Math.PI * 2,
        });
      });
    };

    /* ── Shooting star spawn ── */
    let shootTimer = 0;
    const spawnShoot = () => {
      const angle = (15 + Math.random() * 35) * (Math.PI / 180);
      const colors = isDark
        ? ["rgba(255,255,255", "rgba(165,180,252", "rgba(196,181,253"]
        : ["rgba(99,102,241",  "rgba(139,92,246",  "rgba(168,85,247",  "rgba(79,70,229"];
      shooting.push({
        x: Math.random() * W * 0.75,
        y: Math.random() * H * 0.5,
        vx: Math.cos(angle) * (5 + Math.random() * 6),
        vy: Math.sin(angle) * (5 + Math.random() * 6),
        len: isDark ? 80 + Math.random() * 140 : 100 + Math.random() * 160,
        alpha: 1, life: 0,
        maxLife: 35 + Math.random() * 40,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    /* ── Main draw ── */
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      frame++;
      shootTimer++;

      const mx = mouseRef.current.x - 0.5;  // -0.5 → +0.5
      const my = mouseRef.current.y - 0.5;

      /* LAYER 1 — Nebula patches (slowest, deepest) */
      nebulae.forEach((n) => {
        n.phase       += 0.003;
        n.scalePhase  += 0.0018;
        const px  = n.cx + n.driftX * frame * 0.4  - mx * 22;
        const py  = n.cy + n.driftY * frame * 0.4  - my * 14;
        const scl = 1 + 0.12 * Math.sin(n.scalePhase);
        const a   = n.alpha * (0.8 + 0.2 * Math.sin(n.phase));

        ctx.save();
        const g = ctx.createRadialGradient(px, py, 0, px, py, n.rx * scl);
        g.addColorStop(0,   `rgba(${n.color},${a * 1.8})`);
        g.addColorStop(0.4, `rgba(${n.color},${a})`);
        g.addColorStop(1,   `rgba(${n.color},0)`);
        ctx.scale(1, n.ry / n.rx);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py * (n.rx / n.ry), n.rx * scl, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      /* LAYER 2 — Cosmic dust */
      dust.forEach((d) => {
        d.x = (d.x + d.vx - mx * 0.6 + W) % W;
        d.y = (d.y + d.vy - my * 0.4 + H) % H;
        ctx.save();
        const gd = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
        gd.addColorStop(0,   `rgba(${d.color},${d.alpha * 2})`);
        gd.addColorStop(0.5, `rgba(${d.color},${d.alpha})`);
        gd.addColorStop(1,   `rgba(${d.color},0)`);
        ctx.fillStyle = gd;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      /* LAYER 3 — 3-D star field (warp effect) */
      const speed = 0.3; // warp speed (px per frame on Z axis)
      stars3D.forEach((s) => {
        s.z -= speed;
        if (s.z <= 0) {
          s.z = W;
          s.x = (Math.random() - 0.5) * W * 3;
          s.y = (Math.random() - 0.5) * H * 3;
        }
        const fov = W * 0.5;
        const sx = (s.x / s.z) * fov + CX + mx * 30;
        const sy = (s.y / s.z) * fov + CY + my * 18;
        if (sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) return;

        s.twinkle += s.twinkleSpeed;
        const twink = 0.5 + 0.5 * Math.sin(s.twinkle);
        const size  = Math.min(s.r * (1 - s.z / W) * 3, isDark ? 3.5 : 4.0);
        const alpha = Math.min(twink * (1 - s.z / W) * (isDark ? 1.4 : 1.8), 1);

        /* Warp trail for fast/nearby stars */
        const trailLen = Math.max(0, (1 - s.z / W) * 8 - 1);
        if (trailLen > 0.5) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.35;
          ctx.strokeStyle = s.color;
          ctx.lineWidth   = size * 0.5;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - (sx - CX) * trailLen * 0.04, sy - (sy - CY) * trailLen * 0.04);
          ctx.stroke();
          ctx.restore();
        }

        /* Star dot */
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle   = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();

        /* Glow for bright stars — larger in light mode for visibility */
        if (size > (isDark ? 1.5 : 1.0)) {
          const glowR = size * (isDark ? 5 : 6);
          const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          const glowColor = isDark ? "165,180,252" : "99,102,241";
          glow.addColorStop(0, `rgba(${glowColor},${alpha * (isDark ? 0.5 : 0.45)})`);
          glow.addColorStop(1, `rgba(${glowColor},0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        s.px = sx; s.py = sy;
      });

      /* LAYER 4 — Shooting stars */
      if (shootTimer > 160 && Math.random() < 0.5) {
        spawnShoot();
        shootTimer = 0;
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const ss = shooting[i];
        ss.x += ss.vx; ss.y += ss.vy;
        ss.life++;
        ss.alpha = 1 - ss.life / ss.maxLife;
        if (ss.life > ss.maxLife) { shooting.splice(i, 1); continue; }

        ctx.save();
        ctx.globalAlpha = ss.alpha;
        const g = ctx.createLinearGradient(ss.x, ss.y,
          ss.x - ss.vx / Math.hypot(ss.vx, ss.vy) * ss.len,
          ss.y - ss.vy / Math.hypot(ss.vx, ss.vy) * ss.len);
        g.addColorStop(0,   `${ss.color},0.95)`);
        g.addColorStop(0.25,`${ss.color},0.55)`);
        g.addColorStop(1,   `${ss.color},0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth   = 1.8;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(
          ss.x - ss.vx / Math.hypot(ss.vx, ss.vy) * ss.len,
          ss.y - ss.vy / Math.hypot(ss.vx, ss.vy) * ss.len,
        );
        ctx.stroke();
        ctx.restore();
      }

      /* LAYER 5 — Vignette */
      if (isDark) {
        const vig = ctx.createRadialGradient(CX, CY, H * 0.3, CX, CY, H * 0.9);
        vig.addColorStop(0, "rgba(2,1,8,0)");
        vig.addColorStop(1, "rgba(2,1,8,0.55)");
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);
      } else {
        /* Light mode: soft lavender vignette to enhance galaxy depth */
        const vig = ctx.createRadialGradient(CX, CY, H * 0.25, CX, CY, H * 0.95);
        vig.addColorStop(0, "rgba(237,233,254,0)");
        vig.addColorStop(0.6, "rgba(221,214,254,0.12)");
        vig.addColorStop(1,   "rgba(196,181,253,0.28)");
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);
      }

      animId = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    build();
    draw();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      if (mouseParallax) window.removeEventListener("mousemove", handleMouse);
    };
  }, [isDark, mouseParallax]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
