import React, { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Award, Eye, X, ZoomIn, ZoomOut } from 'lucide-react';
import { certificates } from '../data/portfolio';
import { SectionHeading, sectionClass, wrapClass } from './ui';

export default function Certificates() {
  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(null);
  const [zoom, setZoom] = useState(false);

  const open = (c, e) => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    // Render the certificate before opening so the viewer can be measured at its real size
    flushSync(() => {
      setCurrent(c);
      setZoom(false);
    });
    dlg.classList.remove('is-closing');
    dlg.showModal();
    // Grow the viewer out of the thumbnail that was clicked
    const card = e.currentTarget.closest('article');
    const from = (card ?? e.currentTarget).getBoundingClientRect();
    const box = dlg.getBoundingClientRect();
    dlg.style.transformOrigin = `${from.left + from.width / 2 - box.left}px ${from.top + from.height / 2 - box.top}px`;
  };

  const close = () => {
    const dlg = dialogRef.current;
    if (!dlg?.open) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { dlg.close(); return; }
    dlg.style.transformOrigin = '';
    dlg.classList.add('is-closing');
    const onEnd = (e) => { if (e.target === dlg) finish(); };
    const finish = () => {
      clearTimeout(timer);
      dlg.removeEventListener('animationend', onEnd);
      dlg.classList.remove('is-closing');
      dlg.close();
    };
    const timer = setTimeout(finish, 300); // fallback if animationend never fires
    dlg.addEventListener('animationend', onEnd);
  };

  return (
    <section id="certificates" className={sectionClass}>
      <div className={wrapClass}>
        <SectionHeading label="Certificates" title="Training &" accent="workshops" />

        <div className="grid sm:grid-cols-2 gap-6">
          {certificates.map((c) => (
            <article key={c.title} className="glass-card rounded-3xl p-5 flex gap-5 items-center">
              <button
                onClick={(e) => open(c, e)}
                aria-label={`Open certificate: ${c.title}`}
                className="depth-pop shrink-0 w-24 h-20 sm:w-28 sm:h-24 rounded-xl overflow-hidden border border-stone-200 hover:border-ember-500/50"
              >
                <img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
              </button>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-ember-600">
                  <Award className="w-3.5 h-3.5" /> Certificate
                </span>
                <h3 className="mt-1 font-heading font-bold text-stone-900 leading-snug">{c.title}</h3>
                <p className="mt-1 text-xs text-stone-600">
                  {c.org}{c.date && ` · ${c.date}`}
                </p>
                <button
                  onClick={(e) => open(c, e)}
                  aria-haspopup="dialog"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-ember-500 hover:text-ember-600"
                >
                  <Eye className="w-3.5 h-3.5" /> VIEW CERTIFICATE
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current ? `${current.title} certificate` : 'Certificate'}
        onClick={(e) => e.target === dialogRef.current && close()}
        onCancel={(e) => { e.preventDefault(); close(); }}
        className="w-[min(960px,calc(100vw-24px))] max-h-[92vh] rounded-3xl p-0 bg-white text-stone-900 border border-ember-500/30 shadow-2xl"
      >
        {current && (
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <p className="text-sm text-stone-700 min-w-0 truncate">
                <strong className="text-stone-900">{current.title}</strong> — {current.org}
              </p>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setZoom((z) => !z)}
                  aria-pressed={zoom}
                  className="p-2 rounded-xl glass-panel text-stone-700 hover:text-stone-900"
                  aria-label={zoom ? 'Zoom out' : 'Zoom in'}
                >
                  {zoom ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                </button>
                <button onClick={close} aria-label="Close certificate" className="p-2 rounded-xl glass-panel text-stone-700 hover:text-stone-900">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-2xl bg-stone-100">
              <img
                src={current.image}
                alt={current.alt}
                onClick={() => setZoom((z) => !z)}
                className={`block mx-auto cursor-zoom-in transition-[width] duration-300 ease-out ${zoom ? 'w-[180%] max-w-none cursor-zoom-out' : 'w-full max-h-[75vh] object-contain'}`}
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
