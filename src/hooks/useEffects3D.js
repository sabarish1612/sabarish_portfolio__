import { useEffect, useRef } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';

/**
 * Click feedback for the whole page: a ripple from the click point on buttons
 * and button-like links, and a bounce on elements marked data-pop.
 */
export function useClickEffects() {
  useEffect(() => {
    const onDown = (e) => {
      if (window.matchMedia(REDUCED).matches || !(e.target instanceof Element)) return;

      const pop = e.target.closest('[data-pop]');
      if (pop) {
        pop.classList.remove('is-popping');
        void pop.offsetWidth; // restart the animation on repeat clicks
        pop.classList.add('is-popping');
      }

      const host = e.target.closest('button, a[class*="rounded"]');
      if (!host) return;
      const style = getComputedStyle(host);
      if (style.position === 'static') host.style.position = 'relative';
      host.style.overflow = 'hidden';
      const r = host.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const dot = document.createElement('span');
      dot.className = 'ripple';
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      host.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove(), { once: true });
    };
    const onPopEnd = (e) => e.target.classList?.remove('is-popping');

    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('animationend', onPopEnd);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('animationend', onPopEnd);
    };
  }, []);
}

/** Thin progress bar along the top of the page. Returns a ref for the bar. */
export function useScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return ref;
}
