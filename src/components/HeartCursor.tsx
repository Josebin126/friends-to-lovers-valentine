import React, { useEffect, useRef, useState } from 'react';

interface TrailHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;
  rotation: number;
  color: string;
}

const TRAIL_COLORS = ['#B51232', '#E11D48', '#F2A6B5', '#C6A36A'];

/**
 * Custom elegant red heart-shaped cursor with a lightweight floating heart trail.
 * Automatically disabled on touch/coarse-pointer devices and when reduced motion is preferred.
 */
export const HeartCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPointerHover, setIsPointerHover] = useState(false);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const lastSpawnRef = useRef({ x: -100, y: -100, time: 0 });
  const trailRef = useRef<TrailHeart[]>([]);
  const idCounterRef = useRef(0);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCapability = () => {
      const shouldEnable = finePointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.documentElement.classList.add('heart-cursor-active');
      } else {
        document.documentElement.classList.remove('heart-cursor-active');
      }
    };

    updateCapability();
    finePointerQuery.addEventListener('change', updateCapability);
    reducedMotionQuery.addEventListener('change', updateCapability);

    return () => {
      document.documentElement.classList.remove('heart-cursor-active');
      finePointerQuery.removeEventListener('change', updateCapability);
      reducedMotionQuery.removeEventListener('change', updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawHeart = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      alpha: number,
      color: string
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.globalAlpha = alpha;
      c.fillStyle = color;

      const s = size / 2;
      c.beginPath();
      c.moveTo(0, s * 0.72);
      c.bezierCurveTo(-s * 1.15, -s * 0.05, -s * 0.95, -s * 1.05, 0, -s * 0.36);
      c.bezierCurveTo(s * 0.95, -s * 1.05, s * 1.15, -s * 0.05, 0, s * 0.72);
      c.closePath();
      c.fill();
      c.restore();
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Only track genuine mouse pointers; never interfere with touch/pen
      if (e.pointerType && e.pointerType !== 'mouse') {
        return;
      }

      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      const targetEl = e.target as HTMLElement | null;
      const interactive = Boolean(
        targetEl?.closest('button, a, input, [role="button"], [data-clickable-envelope="true"]')
      );
      setIsPointerHover(interactive);

      const now = performance.now();
      const dx = e.clientX - lastSpawnRef.current.x;
      const dy = e.clientY - lastSpawnRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 14 && now - lastSpawnRef.current.time > 34) {
        lastSpawnRef.current = { x: e.clientX, y: e.clientY, time: now };
        idCounterRef.current += 1;

        if (trailRef.current.length >= 18) {
          trailRef.current.shift();
        }

        trailRef.current.push({
          id: idCounterRef.current,
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          size: 7 + Math.random() * 6,
          vx: (Math.random() - 0.5) * 0.55,
          vy: -0.65 - Math.random() * 0.7,
          opacity: 0.78,
          rotation: (Math.random() - 0.5) * 0.5,
          color: TRAIL_COLORS[idCounterRef.current % TRAIL_COLORS.length],
        });
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let rafId = 0;
    const render = () => {
      // Smooth cursor follow
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.38;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.38;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }

      // Render lightweight floating heart trail on canvas
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = trailRef.current.length - 1; i >= 0; i -= 1) {
        const p = trailRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.opacity -= 0.018;
        p.size *= 0.994;

        if (p.opacity <= 0.02) {
          trailRef.current.splice(i, 1);
          continue;
        }

        drawHeart(ctx, p.x, p.y, p.size, p.rotation, p.opacity, p.color);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled, isVisible]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9998]"
      />

      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] -ml-[10px] -mt-[10px] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          className={`transition-transform duration-150 ease-out drop-shadow-[0_2px_8px_rgba(181,18,50,0.6)] ${
            isPointerHover ? 'scale-125' : 'scale-100'
          }`}
        >
          <defs>
            <linearGradient id="heartCursorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF385C" />
              <stop offset="55%" stopColor="#B51232" />
              <stop offset="100%" stopColor="#6E091E" />
            </linearGradient>
          </defs>
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="url(#heartCursorGrad)"
            stroke="#FFF1E5"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </>
  );
};
