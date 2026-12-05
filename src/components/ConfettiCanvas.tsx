import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface ConfettiCanvasHandle {
  burst: (originX?: number, originY?: number, intensity?: number) => void;
  fireworks: () => void;
  graduationShower: () => void;
  sideCannons: () => void;
  grandFinale: () => void;
  trailSpark: (x: number, y: number) => void;
}

type ParticleKind = 'confetti' | 'spark' | 'ribbon' | 'star' | 'shockwave';

interface Particle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  fadeRate: number;
  gravity: number;
  drag: number;
  tiltPhase: number;
}

const CONFETTI_COLORS = [
  '#C88A1E', // Champagne gold
  '#E6BA5C', // Warm light gold
  '#F5D58A', // Shimmer gold
  '#181512', // Deep tuxedo ink
  '#F5EFE6', // Warm ivory
  '#FFFFFF', // Crisp white
];

const SPARK_COLORS = ['#FFF6D6', '#F5D58A', '#E6BA5C', '#C88A1E', '#FFFFFF'];

export const ConfettiCanvas = forwardRef<ConfettiCanvasHandle>(function ConfettiCanvas(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const ensureLoop = () => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const drawFourPointStar = (ctx: CanvasRenderingContext2D, radius: number) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? radius : radius * 0.35;
      const angle = (Math.PI / 4) * i;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  };

  const tick = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const alive: Particle[] = [];
    for (const p of particlesRef.current) {
      if (p.kind === 'shockwave') {
        p.width += 7.5;
        p.opacity -= p.fadeRate;
      } else {
        p.x += p.vx + (p.kind === 'confetti' || p.kind === 'ribbon' ? Math.sin(p.tiltPhase) * 0.6 : 0);
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.kind === 'spark' ? 0.972 : 0.995;
        p.rotation += p.rotationSpeed;
        p.tiltPhase += 0.085;
        p.opacity -= p.fadeRate;
      }

      if (p.opacity > 0.02 && p.y < window.innerHeight + 80) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.opacity);

        if (p.kind === 'shockwave') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(0, 0, p.width, 0, Math.PI * 2);
          ctx.stroke();
        } else if (p.kind === 'spark') {
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#E6BA5C';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(0, 0, p.width, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'star') {
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#F5D58A';
          ctx.shadowBlur = 10;
          drawFourPointStar(ctx, p.width);
        } else if (p.kind === 'ribbon') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-p.width, 0);
          ctx.quadraticCurveTo(0, Math.sin(p.tiltPhase) * 9, p.width, 0);
          ctx.stroke();
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(
            -p.width / 2,
            -p.height / 2,
            p.width,
            p.height * Math.cos(p.tiltPhase)
          );
        }

        ctx.restore();
        alive.push(p);
      }
    }

    particlesRef.current = alive;
    if (alive.length > 0) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
    }
  };

  const spawnBurst = (originX: number, originY: number, intensity: number) => {
    for (let i = 0; i < intensity; i++) {
      const isRibbon = i % 7 === 0;
      const isStar = i % 11 === 0;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
      const speed = 4 + Math.random() * 11;
      particlesRef.current.push({
        kind: isStar ? 'star' : isRibbon ? 'ribbon' : 'confetti',
        x: originX + (Math.random() - 0.5) * 50,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.3,
        width: isStar ? 5 + Math.random() * 4 : isRibbon ? 11 + Math.random() * 6 : 6 + Math.random() * 6,
        height: 8 + Math.random() * 8,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.18,
        opacity: 1,
        fadeRate: 0.004,
        gravity: 0.15,
        drag: 0.985,
        tiltPhase: Math.random() * Math.PI * 2,
      });
    }
  };

  const spawnFireworkAt = (cx: number, cy: number) => {
    // Luminous expanding golden ring shockwave
    particlesRef.current.push({
      kind: 'shockwave',
      x: cx,
      y: cy,
      vx: 0,
      vy: 0,
      width: 6,
      height: 6,
      color: '#F5D58A',
      rotation: 0,
      rotationSpeed: 0,
      opacity: 0.75,
      fadeRate: 0.025,
      gravity: 0,
      drag: 1,
      tiltPhase: 0,
    });

    // Outer chrysanthemum sparks
    const outerCount = 68;
    for (let i = 0; i < outerCount; i++) {
      const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.14;
      const speed = 3.2 + Math.random() * 6.8;
      particlesRef.current.push({
        kind: i % 6 === 0 ? 'star' : 'spark',
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        width: i % 6 === 0 ? 5.5 : 1.9 + Math.random() * 2.2,
        height: 2,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        opacity: 1,
        fadeRate: 0.01 + Math.random() * 0.006,
        gravity: 0.05,
        drag: 0.975,
        tiltPhase: 0,
      });
    }

    // Inner bright core ring
    const innerCount = 24;
    for (let i = 0; i < innerCount; i++) {
      const angle = (Math.PI * 2 * i) / innerCount;
      const speed = 1.6 + Math.random() * 2.1;
      particlesRef.current.push({
        kind: 'spark',
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        width: 2.2,
        height: 2.2,
        color: '#FFFFFF',
        rotation: 0,
        rotationSpeed: 0,
        opacity: 1,
        fadeRate: 0.016,
        gravity: 0.04,
        drag: 0.96,
        tiltPhase: 0,
      });
    }

    spawnBurst(cx, cy, 22);
  };

  const spawnSideCannons = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const shoot = (startX: number, dirX: number) => {
      for (let i = 0; i < 65; i++) {
        const isRibbon = i % 5 === 0;
        const isStar = i % 9 === 0;
        const speed = 8 + Math.random() * 11;
        const angleSpread = -Math.PI / 3 + (Math.random() - 0.5) * 0.65;
        particlesRef.current.push({
          kind: isStar ? 'star' : isRibbon ? 'ribbon' : 'confetti',
          x: startX,
          y: h * 0.86,
          vx: Math.cos(angleSpread) * speed * dirX,
          vy: Math.sin(angleSpread) * speed - 4,
          width: isStar ? 6 : isRibbon ? 12 : 7 + Math.random() * 5,
          height: 9 + Math.random() * 6,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
          opacity: 1,
          fadeRate: 0.0036,
          gravity: 0.16,
          drag: 0.988,
          tiltPhase: Math.random() * Math.PI * 2,
        });
      }
    };
    shoot(16, 1);
    shoot(w - 16, -1);
  };

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useImperativeHandle(ref, () => ({
    burst(originX = window.innerWidth / 2, originY = window.innerHeight * 0.35, intensity = 75) {
      if (isReducedMotion()) return;
      spawnBurst(originX, originY, intensity);
      ensureLoop();
    },

    fireworks() {
      if (isReducedMotion()) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const points = [
        { x: w * 0.22, y: h * 0.26, delay: 0 },
        { x: w * 0.76, y: h * 0.24, delay: 200 },
        { x: w * 0.5, y: h * 0.19, delay: 420 },
        { x: w * 0.32, y: h * 0.36, delay: 680 },
        { x: w * 0.68, y: h * 0.34, delay: 900 },
      ];
      points.forEach((pt) => {
        const id = window.setTimeout(() => {
          spawnFireworkAt(pt.x, pt.y);
          ensureLoop();
        }, pt.delay);
        timersRef.current.push(id);
      });
    },

    graduationShower() {
      if (isReducedMotion()) return;
      const w = window.innerWidth;
      for (let wave = 0; wave < 6; wave++) {
        const id = window.setTimeout(() => {
          for (let i = 0; i < 36; i++) {
            const isRibbon = i % 5 === 0;
            const isStar = i % 10 === 0;
            particlesRef.current.push({
              kind: isStar ? 'star' : isRibbon ? 'ribbon' : 'confetti',
              x: Math.random() * w,
              y: -20 - Math.random() * 40,
              vx: (Math.random() - 0.5) * 1.9,
              vy: 2.5 + Math.random() * 3.1,
              width: isStar ? 5.5 : isRibbon ? 12 : 6 + Math.random() * 5,
              height: 8 + Math.random() * 7,
              color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.12,
              opacity: 0.96,
              fadeRate: 0.0026,
              gravity: 0.045,
              drag: 0.995,
              tiltPhase: Math.random() * Math.PI * 2,
            });
          }
          ensureLoop();
        }, wave * 300);
        timersRef.current.push(id);
      }
    },

    sideCannons() {
      if (isReducedMotion()) return;
      spawnSideCannons();
      ensureLoop();
    },

    grandFinale() {
      if (isReducedMotion()) return;
      spawnSideCannons();
      ensureLoop();
      const w = window.innerWidth;
      const h = window.innerHeight;
      const points = [
        { x: w * 0.24, y: h * 0.28, delay: 140 },
        { x: w * 0.76, y: h * 0.28, delay: 300 },
        { x: w * 0.5, y: h * 0.22, delay: 520 },
        { x: w * 0.36, y: h * 0.34, delay: 780 },
        { x: w * 0.64, y: h * 0.34, delay: 980 },
      ];
      points.forEach((pt) => {
        const id = window.setTimeout(() => {
          spawnFireworkAt(pt.x, pt.y);
          ensureLoop();
        }, pt.delay);
        timersRef.current.push(id);
      });
      const showerId = window.setTimeout(() => {
        for (let i = 0; i < 65; i++) {
          particlesRef.current.push({
            kind: i % 4 === 0 ? 'star' : i % 3 === 0 ? 'ribbon' : 'confetti',
            x: Math.random() * w,
            y: -25 - Math.random() * 60,
            vx: (Math.random() - 0.5) * 2.2,
            vy: 2.8 + Math.random() * 3.2,
            width: i % 4 === 0 ? 6 : 9,
            height: 9,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.14,
            opacity: 1,
            fadeRate: 0.0025,
            gravity: 0.05,
            drag: 0.995,
            tiltPhase: Math.random() * Math.PI * 2,
          });
        }
        ensureLoop();
      }, 420);
      timersRef.current.push(showerId);
    },

    trailSpark(x: number, y: number) {
      if (isReducedMotion()) return;
      if (particlesRef.current.length > 260) return;
      particlesRef.current.push({
        kind: Math.random() > 0.65 ? 'star' : 'spark',
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -0.4 - Math.random() * 1.1,
        width: Math.random() > 0.65 ? 4.2 : 1.8,
        height: 2,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: 0.05,
        opacity: 0.85,
        fadeRate: 0.024,
        gravity: 0.02,
        drag: 0.98,
        tiltPhase: 0,
      });
      ensureLoop();
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none w-full h-full"
    />
  );
});
