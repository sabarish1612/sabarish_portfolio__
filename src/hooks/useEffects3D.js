import { useEffect, useRef } from 'react';

const FINE_POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const TILT_SELECTOR = '[data-tilt], .glass-card';

/**
 * Mouse-follow 3D tilt and light glare for every card.
 * One delegated listener writes CSS variables (--rx, --ry, --gx, --gy) once per
 * frame; index.css turns them into the transform. Mouse users only.
 */
export function useCardTilt() {
  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return undefined;
    let current = null;
    let frame = 0;

    const reset = (el) => {
      el.classList.remove('is-tilting');
      ['--rx', '--ry', '--gx', '--gy'].forEach((p) => el.style.removeProperty(p));
    };

    const onMove = (e) => {
      const el = e.target instanceof Element ? e.target.closest(TILT_SELECTOR) : null;
      if (el !== current) {
        cancelAnimationFrame(frame);
        if (current) reset(current);
        current = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const max = Number(el.dataset.tiltMax) || 7;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.classList.add('is-tilting');
        el.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      if (current) reset(current);
      current = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (current) reset(current);
    };
  }, []);
}

/** Section contents rise into place the first time they scroll into view. */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!('IntersectionObserver' in window)) return undefined;

    const targets = Array.from(document.querySelectorAll('main section:not(#home) > div > *'));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    targets.forEach((el) => {
      el.classList.add('reveal');
      io.observe(el);
    });
    return () => {
      io.disconnect();
      targets.forEach((el) => el.classList.remove('reveal', 'is-visible'));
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
