import { useEffect, useRef } from 'react';
import { ConfettiPiece, stepConfettiPiece } from '../utils/birthdayState';

interface FestiveCanvasProps {
  burstToken: number;
}

interface FloatingOrb {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  color: string;
  alpha: number;
}

const CONFETTI_COLORS = [
  '#B83B5E', // rose carmine
  '#D49B35', // warm gold
  '#F0C869', // bright champagne
  '#E06D88', // coral blush
  '#5A9E8F', // festive sage teal
  '#E8A87C', // warm peach
];

const ORB_COLORS = [
  'rgba(201, 150, 59, 0.24)',
  'rgba(232, 201, 132, 0.28)',
  'rgba(184, 59, 94, 0.14)',
  'rgba(240, 198, 207, 0.22)',
];

export function FestiveCanvas({ burstToken }: FestiveCanvasProps) {
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const lastBurstRef = useRef<number>(0);

  // Trigger joyful foreground confetti burst across the visible viewport
  useEffect(() => {
    if (burstToken === 0 || burstToken === lastBurstRef.current) return;
    lastBurstRef.current = burstToken;

    const w = window.innerWidth;
    const h = window.innerHeight;

    const newPieces: ConfettiPiece[] = [];
    const origins = [
      { x: w * 0.22, y: h * 0.72, angleCenter: -Math.PI * 0.36, spread: 0.7, count: 42 },
      { x: w * 0.5, y: h * 0.62, angleCenter: -Math.PI * 0.5, spread: 1.5, count: 56 },
      { x: w * 0.78, y: h * 0.72, angleCenter: -Math.PI * 0.64, spread: 0.7, count: 42 },
    ];

    let colorIndex = 0;
    for (const origin of origins) {
      for (let i = 0; i < origin.count; i++) {
        const angle = origin.angleCenter + (Math.random() - 0.5) * origin.spread;
        const speed = 320 + Math.random() * 440;
        newPieces.push({
          x: origin.x + (Math.random() - 0.5) * 40,
          y: origin.y + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 80,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 11,
          width: 8 + Math.random() * 8,
          height: 5 + Math.random() * 5,
          color: CONFETTI_COLORS[colorIndex % CONFETTI_COLORS.length],
          alpha: 1,
          life: 0,
          maxLife: 2.6 + Math.random() * 1.6,
        });
        colorIndex++;
      }
    }

    confettiRef.current = [...confettiRef.current, ...newPieces];
  }, [burstToken]);

  // Ambient floating golden bokeh lights (behind content at z-0)
  useEffect(() => {
    const canvas = ambientCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const orbCount = width < 640 ? 16 : 26;
    const orbs: FloatingOrb[] = Array.from({ length: orbCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 3 + Math.random() * 11,
      speedY: 9 + Math.random() * 16,
      driftX: 8 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      color: ORB_COLORS[i % ORB_COLORS.length],
      alpha: 0.45 + Math.random() * 0.45,
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      for (const orb of orbs) {
        if (!prefersReduced) {
          orb.y -= orb.speedY * dt;
          if (orb.y + orb.radius < -20) {
            orb.y = height + orb.radius + 10;
            orb.x = Math.random() * width;
          }
        }
        const ox = orb.x + Math.sin(t * 0.7 + orb.phase) * orb.driftX;
        const pulse = 0.78 + Math.sin(t * 1.4 + orb.phase) * 0.22;

        ctx.save();
        ctx.globalAlpha = orb.alpha * pulse;
        ctx.fillStyle = orb.color;
        ctx.beginPath();
        ctx.arc(ox, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();

        if (orb.radius < 6.5) {
          ctx.fillStyle = 'rgba(255, 252, 240, 0.85)';
          ctx.beginPath();
          ctx.arc(ox, orb.y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (prefersReduced) {
      renderFrame(lastTime);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Foreground celebratory confetti layer (above cards and envelope at z-40)
  useEffect(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();

    const renderConfetti = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (confettiRef.current.length > 0) {
        const surviving: ConfettiPiece[] = [];
        for (const piece of confettiRef.current) {
          const updated = stepConfettiPiece(piece, dt);
          if (updated.life < updated.maxLife && updated.y < height + 50) {
            surviving.push(updated);
            ctx.save();
            ctx.translate(updated.x, updated.y);
            ctx.rotate(updated.rotation);
            ctx.globalAlpha = updated.alpha;
            ctx.fillStyle = updated.color;
            const flutter = Math.cos(updated.rotation * 2.2);
            ctx.fillRect(
              -updated.width / 2,
              (-updated.height / 2) * flutter,
              updated.width,
              updated.height * Math.max(0.28, Math.abs(flutter)),
            );
            ctx.restore();
          }
        }
        confettiRef.current = surviving;
      }

      rafId = window.requestAnimationFrame(renderConfetti);
    };

    rafId = window.requestAnimationFrame(renderConfetti);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      <canvas
        ref={ambientCanvasRef}
        aria-hidden="true"
        data-testid="festive-ambient-canvas"
        className="pointer-events-none fixed inset-0 z-0"
      />
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        data-testid="festive-confetti-canvas"
        className="pointer-events-none fixed inset-0 z-40"
      />
    </>
  );
}
