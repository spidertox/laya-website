import { useEffect, useRef } from 'react';

/**
 * Full-page ambient acoustic background paired with subtle, GPU-lightweight
 * falling rain streaks across the entire viewport (respects reduced motion).
 */
export default function RainBackdrop({ theme, rainEnabled }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let drops = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 42 : width < 1024 ? 68 : 96;
      drops = Array.from({ length: count }, (_, idx) => ({
        x: (Math.random() * (width + 120)) - 60,
        y: Math.random() * height,
        len: 12 + Math.random() * 24,
        speed: 4.2 + Math.random() * 4.8,
        drift: -0.55 - Math.random() * 0.45,
        alpha: 0.08 + Math.random() * 0.14,
        warm: idx % 7 === 0,
      }));
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);
      if (!rainEnabled) return;

      const isLight = theme === 'light';
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';

      for (let i = 0; i < drops.length; i += 1) {
        const d = drops[i];
        ctx.beginPath();
        if (isLight) {
          ctx.strokeStyle = d.warm
            ? `rgba(0, 50, 168, ${d.alpha * 0.62})`
            : `rgba(252, 59, 127, ${d.alpha * 0.56})`;
        } else {
          ctx.strokeStyle = d.warm
            ? `rgba(252, 59, 127, ${d.alpha * 0.88})`
            : `rgba(254, 241, 207, ${d.alpha * 0.82})`;
        }
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.drift * 3, d.y + d.len);
        ctx.stroke();

        if (animate) {
          d.x += d.drift;
          d.y += d.speed;
          if (d.y > height + 30 || d.x < -80) {
            d.y = -20 - Math.random() * 40;
            d.x = Math.random() * (width + 100);
          }
        }
      }
    };

    setup();

    if (!rainEnabled) {
      ctx.clearRect(0, 0, width, height);
      return undefined;
    }

    if (reducedMotion) {
      drawFrame(false);
      window.addEventListener('resize', setup);
      return () => window.removeEventListener('resize', setup);
    }

    const tick = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', setup);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', setup);
    };
  }, [theme, rainEnabled]);

  return (
    <div className="ambient-stage-photo" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="./bg-vertical-guitar.jpg" />
        <img src="./bg-warm-guitar.jpg" alt="" />
      </picture>
      <div className="ambient-stage-scrim" />
      <canvas ref={canvasRef} className="rain-canvas" />
    </div>
  );
}
