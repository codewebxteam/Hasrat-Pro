import { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  className?: string;
}

/**
 * Lightweight 60fps ambient dust & volumetric champagne rim-light field.
 * Strictly monochromatic using Champagne Beige (#EEF5FB) particles over Deep Olive.
 */
export function AmbientCanvas({ className = '' }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let smoothX = 0.5;
    let smoothY = 0.5;

    interface Mote {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
      depth: number;
    }

    const moteCount = 46;
    const motes: Mote[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      motes.length = 0;
      for (let i = 0; i < moteCount; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.6 + Math.random() * 1.6,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.06 - Math.random() * 0.18,
          alpha: 0.1 + Math.random() * 0.34,
          depth: 0.3 + Math.random() * 0.7,
        });
      }
    };

    resize();
    seed();

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX / Math.max(window.innerWidth, 1);
      mouseY = e.clientY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handleMove, { passive: true });

    const render = () => {
      smoothX += (mouseX - smoothX) * 0.04;
      smoothY += (mouseY - smoothY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Soft volumetric champagne light bloom reacting to cursor
      const gx = width * (0.28 + smoothX * 0.44);
      const gy = height * (0.25 + smoothY * 0.42);
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(width, height) * 0.45);
      glow.addColorStop(0, 'rgba(238, 245, 251, 0.09)');
      glow.addColorStop(0.5, 'rgba(0, 168, 150, 0.06)');
      glow.addColorStop(1, 'rgba(7, 39, 102, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle floating dust particles with parallax offset
      const ox = (smoothX - 0.5) * 26;
      const oy = (smoothY - 0.5) * 18;

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        ctx.beginPath();
        ctx.arc(m.x + ox * m.depth, m.y + oy * m.depth, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(238, 245, 251, ${m.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none w-full h-full ${className}`}
    />
  );
}
