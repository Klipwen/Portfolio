import { useEffect, useRef } from 'react';
import './ScrollBackground.css';

// Curated tonal contour levels across the [-1, 1] elevation field.
// Warm-sand minor lines paired with whisper-soft sage index contours so lines stay
// cleanly in the background plane and never compete with foreground typography.
const CONTOUR_LEVELS = [
  { value: -0.68, stroke: 'rgba(196, 178, 146, 0.24)', width: 0.85 },
  { value: -0.46, stroke: 'rgba(119, 141, 122, 0.19)', width: 1.15 },
  { value: -0.24, stroke: 'rgba(196, 178, 146, 0.26)', width: 0.85 },
  { value: -0.02, stroke: 'rgba(196, 178, 146, 0.22)', width: 0.85 },
  { value: 0.2, stroke: 'rgba(119, 141, 122, 0.21)', width: 1.2 },
  { value: 0.42, stroke: 'rgba(196, 178, 146, 0.26)', width: 0.85 },
  { value: 0.64, stroke: 'rgba(178, 160, 130, 0.23)', width: 1.0 },
];

const lerpEdge = (a, b, level) => {
  const denom = b - a;
  if (Math.abs(denom) < 1e-6) return 0.5;
  return (level - a) / denom;
};

/**
 * ScrollBackground
 * Renders interactive topographic contour waves that glide, morph, and carry smooth
 * inertia as the user scrolls, plus gently curve around the mouse pointer on desktop.
 */
export default function ScrollBackground() {
  const canvasRef = useRef(null);
  const sandWashRef = useRef(null);
  const sageWashRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reduceMotionQuery.matches;

    let width = 0;
    let height = 0;
    let cellSize = 20;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    let rafId = null;
    let isHidden = document.hidden;

    // Smooth scroll state (inertia via lerp)
    let targetScrollY = window.scrollY || 0;
    let smoothScrollY = targetScrollY;
    let scrollMomentum = 0;

    // Smooth pointer state (desktop fine pointer only)
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerStrength = 0;
    let pointerStrength = 0;

    let startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width || window.innerWidth));
      const nextH = Math.max(1, Math.round(rect.height || window.innerHeight));

      // Ignore tiny height shifts on mobile when address bar toggles
      if (width === nextW && Math.abs(height - nextH) < 72 && width > 0) {
        return;
      }

      width = nextW;
      height = nextH;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Adapt grid density cleanly across desktop, tablet, and mobile
      if (width < 640) {
        cellSize = 24;
      } else if (width < 1024) {
        cellSize = 22;
      } else {
        cellSize = 20;
      }

      cols = Math.ceil(width / cellSize) + 1;
      rows = Math.ceil(height / cellSize) + 1;
      field = new Float32Array(cols * rows);
    };

    const getScrollProgress = (sy) => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, sy / maxScroll));
    };

    const updateWashes = (progress) => {
      if (sandWashRef.current) {
        const tx = (progress - 0.5) * 14;
        const ty = progress * -12;
        sandWashRef.current.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0)`;
      }
      if (sageWashRef.current) {
        const tx = (0.5 - progress) * 16;
        const ty = (progress - 0.35) * 14;
        sageWashRef.current.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0)`;
      }
    };

    const drawFrame = (now) => {
      // Smooth scroll follow + subtle velocity wave impulse
      const deltaScroll = targetScrollY - smoothScrollY;
      smoothScrollY += deltaScroll * 0.085;
      scrollMomentum += (Math.min(120, Math.abs(deltaScroll)) * 0.00055 - scrollMomentum) * 0.08;

      // Smooth pointer follow
      pointerX += (targetPointerX - pointerX) * 0.1;
      pointerY += (targetPointerY - pointerY) * 0.1;
      pointerStrength += (targetPointerStrength - pointerStrength) * 0.08;

      const progress = getScrollProgress(smoothScrollY);
      updateWashes(progress);

      const elapsed = reducedMotion ? 0 : (now - startTime) * 0.001;
      // Elevation phase driven by gentle idle drift + scroll progress + scroll momentum
      const phase = elapsed * 0.24 + progress * 2.8 + scrollMomentum * 4.2;

      // Vertical terrain glide tied smoothly to scroll
      const scrollOffsetY = smoothScrollY * 0.45;
      // Scale terrain cleanly for screen size so mobile doesn't look cramped
      const freq = width < 640 ? 0.0034 : 0.0026;

      const hasPointer = pointerStrength > 0.004;
      const pointerRadius = width < 1024 ? 210 : 270;
      const pointerRadiusSq = pointerRadius * pointerRadius;

      // 1. Sample 2D domain-warped topographic heightfield
      let idx = 0;
      for (let r = 0; r < rows; r += 1) {
        const sy = r * cellSize;
        const wy = (sy + scrollOffsetY) * freq;
        const dy = sy - pointerY;
        const dy2 = dy * dy;

        for (let c = 0; c < cols; c += 1) {
          const sx = c * cellSize;
          const wx = sx * freq;

          // Organic domain warp to create natural closed ridges & valleys
          const warpX =
            Math.sin(wy * 1.35 + phase * 0.5) * 0.46 +
            Math.cos((wx + wy) * 0.85 - phase * 0.32) * 0.26;
          const warpY =
            Math.cos(wx * 1.25 - phase * 0.42) * 0.46 +
            Math.sin((wx - wy) * 0.9 + phase * 0.28) * 0.26;

          const u = wx + warpX;
          const v = wy + warpY;

          let h =
            Math.sin(u * 1.15 + phase * 0.22) * Math.cos(v * 1.05 - phase * 0.18) * 0.52 +
            Math.sin(u * 0.62 - v * 0.94 + phase * 0.14) * 0.3 +
            Math.cos(u * 1.85 + v * 1.42 - phase * 0.24) * 0.18;

          // Soft radial elevation peak around mouse pointer
          if (hasPointer) {
            const dx = sx - pointerX;
            const d2 = dx * dx + dy2;
            if (d2 < pointerRadiusSq) {
              const falloff = 1 - d2 / pointerRadiusSq;
              h += falloff * falloff * 0.46 * pointerStrength;
            }
          }

          field[idx] = h;
          idx += 1;
        }
      }

      // 2. Render iso-contours via Marching Squares
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const maxRow = rows - 1;
      const maxCol = cols - 1;

      for (let l = 0; l < CONTOUR_LEVELS.length; l += 1) {
        const { value: level, stroke, width: lineWidth } = CONTOUR_LEVELS[l];
        ctx.beginPath();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;

        for (let r = 0; r < maxRow; r += 1) {
          const rowOffset = r * cols;
          const nextRowOffset = rowOffset + cols;
          const y0 = r * cellSize;
          const y1 = y0 + cellSize;

          for (let c = 0; c < maxCol; c += 1) {
            const tl = field[rowOffset + c];
            const tr = field[rowOffset + c + 1];
            const br = field[nextRowOffset + c + 1];
            const bl = field[nextRowOffset + c];

            // Fast reject cells that don't straddle this contour level
            const mask =
              (tl >= level ? 8 : 0) |
              (tr >= level ? 4 : 0) |
              (br >= level ? 2 : 0) |
              (bl >= level ? 1 : 0);

            if (mask === 0 || mask === 15) continue;

            const x0 = c * cellSize;
            const x1 = x0 + cellSize;

            // Lazy edge interpolation helpers
            const topX = x0 + lerpEdge(tl, tr, level) * cellSize;
            const bottomX = x0 + lerpEdge(bl, br, level) * cellSize;
            const leftY = y0 + lerpEdge(tl, bl, level) * cellSize;
            const rightY = y0 + lerpEdge(tr, br, level) * cellSize;

            switch (mask) {
              case 1:
              case 14:
                ctx.moveTo(x0, leftY);
                ctx.lineTo(bottomX, y1);
                break;
              case 2:
              case 13:
                ctx.moveTo(bottomX, y1);
                ctx.lineTo(x1, rightY);
                break;
              case 3:
              case 12:
                ctx.moveTo(x0, leftY);
                ctx.lineTo(x1, rightY);
                break;
              case 4:
              case 11:
                ctx.moveTo(topX, y0);
                ctx.lineTo(x1, rightY);
                break;
              case 5: {
                const center = (tl + tr + br + bl) * 0.25;
                if (center >= level) {
                  ctx.moveTo(topX, y0);
                  ctx.lineTo(x0, leftY);
                  ctx.moveTo(x1, rightY);
                  ctx.lineTo(bottomX, y1);
                } else {
                  ctx.moveTo(topX, y0);
                  ctx.lineTo(x1, rightY);
                  ctx.moveTo(x0, leftY);
                  ctx.lineTo(bottomX, y1);
                }
                break;
              }
              case 6:
              case 9:
                ctx.moveTo(topX, y0);
                ctx.lineTo(bottomX, y1);
                break;
              case 7:
              case 8:
                ctx.moveTo(topX, y0);
                ctx.lineTo(x0, leftY);
                break;
              case 10: {
                const center = (tl + tr + br + bl) * 0.25;
                if (center >= level) {
                  ctx.moveTo(topX, y0);
                  ctx.lineTo(x1, rightY);
                  ctx.moveTo(x0, leftY);
                  ctx.lineTo(bottomX, y1);
                } else {
                  ctx.moveTo(topX, y0);
                  ctx.lineTo(x0, leftY);
                  ctx.moveTo(x1, rightY);
                  ctx.lineTo(bottomX, y1);
                }
                break;
              }
              default:
                break;
            }
          }
        }

        ctx.stroke();
      }
    };

    const tick = (now) => {
      if (isHidden || reducedMotion) {
        rafId = null;
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(performance.now());
        return;
      }
      if (!rafId && !isHidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY || 0;
    };

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      targetPointerX = e.clientX;
      targetPointerY = e.clientY;
      targetPointerStrength = 1;
    };

    const handlePointerLeave = () => {
      targetPointerStrength = 0;
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (isHidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!isHidden) {
        startLoop();
      }
    };

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        drawFrame(performance.now());
      } else if (!reducedMotion) {
        startTime = performance.now();
        startLoop();
      }
    };

    const handleResize = () => {
      resize();
      if (reducedMotion) {
        drawFrame(performance.now());
      }
    };

    resize();
    startLoop();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    reduceMotionQuery.addEventListener?.('change', handleMotionChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      reduceMotionQuery.removeEventListener?.('change', handleMotionChange);
    };
  }, []);

  return (
    <div className="scroll-bg" aria-hidden="true">
      <div className="scroll-bg__wash scroll-bg__wash--sand" ref={sandWashRef} />
      <div className="scroll-bg__wash scroll-bg__wash--sage" ref={sageWashRef} />
      <canvas className="scroll-bg__canvas" ref={canvasRef} />
    </div>
  );
}
