import { useEffect, useState, useRef } from 'react';

/**
 * useActiveSection
 * Robust, high-precision scrollspy hook.
 * Detects which section is currently in view and returns [activeId, setActiveIdManually].
 */
export default function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');
  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrollingRef.current) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      // 1. Top of page: activate first section (home)
      if (scrollY < 120) {
        setActiveId(sectionIds[0]);
        return;
      }

      // 2. Bottom of page: activate last section (contact)
      if (windowHeight + scrollY >= scrollHeight - 80) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // 3. Focal trigger line (~35% down the viewport)
      const focalLine = windowHeight * 0.35;
      let matched = null;

      for (let i = 0; i < sectionIds.length; i++) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= focalLine && rect.bottom >= focalLine) {
            matched = id;
            break;
          }
        }
      }

      if (matched) {
        setActiveId(matched);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, [sectionIds]);

  const setSectionManually = (id) => {
    setActiveId(id);
    isClickScrollingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 850);
  };

  return [activeId, setSectionManually];
}
