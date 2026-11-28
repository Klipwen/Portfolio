import { useEffect, useRef } from 'react';

/**
 * useMouseLight
 * Tracks the mouse cursor position across the entire viewport and dynamically sets
 * the --lx and --ly CSS variables so that the neumorphic light source follows the mouse 360°.
 *
 * Physics:
 * - When cursor is at top-left: light comes from top-left (--lx = -1, --ly = -1)
 * - When cursor is at top-right: light comes from top-right (--lx = 1, --ly = -1)
 * - When cursor is at bottom-right: light comes from bottom-right (--lx = 1, --ly = 1)
 * - When cursor is at bottom-left: light comes from bottom-left (--lx = -1, --ly = 1)
 *
 * Uses requestAnimationFrame for 60fps/120fps silky-smooth performance with zero lag.
 */
export default function useMouseLight() {
  const coordsRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef(null);

  useEffect(() => {
    // Only run on devices with a mouse/pointer
    if (typeof window === 'undefined') return;

    const root = document.documentElement.style;

    // Set initial default light (top-left)
    root.setProperty('--lx', '-1.000');
    root.setProperty('--ly', '-1.000');

    const updateLight = () => {
      const { x, y } = coordsRef.current;
      const w = window.innerWidth || 1920;
      const h = window.innerHeight || 1080;

      // Center offset
      const cx = w / 2;
      const cy = h / 2;
      const dx = x - cx;
      const dy = y - cy;

      // Calculate angle from center to mouse
      const angle = Math.atan2(dy, dx);
      const dist = Math.hypot(dx / cx, dy / cy);

      // Keep minimum depth so shadows stay defined even when near center
      const intensity = Math.min(Math.max(0.75, dist), 1.0);

      // Calculate directional vector
      const lx = (Math.cos(angle) * Math.SQRT2 * intensity).toFixed(3);
      const ly = (Math.sin(angle) * Math.SQRT2 * intensity).toFixed(3);

      root.setProperty('--lx', lx);
      root.setProperty('--ly', ly);

      rafIdRef.current = null;
    };

    const handlePointerMove = (e) => {
      coordsRef.current.x = e.clientX;
      coordsRef.current.y = e.clientY;

      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(updateLight);
      }
    };

    const handlePointerLeave = () => {
      // Smoothly return to classic top-left when cursor leaves window
      root.setProperty('--lx', '-1.000');
      root.setProperty('--ly', '-1.000');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);
}
