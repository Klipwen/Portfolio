import { useEffect } from 'react';
import Lenis from 'lenis';

let activeLenis = null;

/**
 * Smoothly scrolls to a numeric Y position, selector, or DOM element using Lenis
 * when active, falling back gracefully to native window.scrollTo.
 */
export function smoothScrollTo(target, offset = -80) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset, duration: 1.05 });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
    return;
  }

  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

export function pauseSmoothScroll() {
  activeLenis?.stop();
}

export function resumeSmoothScroll() {
  activeLenis?.start();
}

/**
 * useSmoothScroll
 * Adds silky desktop wheel inertia via Lenis while keeping mobile touch scroll native
 * and honoring prefers-reduced-motion. Also intercepts in-page #anchor links cleanly.
 */
export default function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;

    const start = () => {
      if (lenis || reduceMotionQuery.matches) return;

      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        autoRaf: true,
      });
      activeLenis = lenis;
    };

    const stop = () => {
      if (!lenis) return;
      lenis.destroy();
      lenis = null;
      activeLenis = null;
    };

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor || event.defaultPrevented) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      event.preventDefault();
      smoothScrollTo(targetEl, -80);
    };

    const handleMotionChange = (event) => {
      if (event.matches) {
        stop();
      } else {
        start();
      }
    };

    start();
    document.addEventListener('click', handleAnchorClick);
    reduceMotionQuery.addEventListener?.('change', handleMotionChange);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      reduceMotionQuery.removeEventListener?.('change', handleMotionChange);
      stop();
    };
  }, []);
}
