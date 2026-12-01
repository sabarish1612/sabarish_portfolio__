import React, { useRef, useState } from 'react';
import { Github, Eye, X, CheckCircle2, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolio';
import { SectionHeading, Tag, sectionClass, wrapClass } from './ui';

/** Small animated diagram of the project's pipeline steps. */
function Pipeline({ steps }) {
  return (
    <div className="relative h-full min-h-[220px] flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <div className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-ember-500/15 to-transparent animate-[scan_3.5s_ease-in-out_infinite]" aria-hidden="true" />
      <ol className="relative flex flex-col sm:flex-row items-center gap-3 sm:gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-2">
            <div className="w-28 h-24 rounded-2xl border border-ember-500/40 bg-white flex flex-col items-center justify-center text-center shadow-ember/40">
              <span className="font-heading text-2xl font-extrabold text-ember-500">0{i + 1}</span>
              <span className="mt-1 text-[11px] font-mono text-stone-700 px-2">{s}</span>
            </div>
            {i < steps.length - 1 && <span className="text-ember-500 font-mono rotate-90 sm:rotate-0" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Projects() {
  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(null);

  const open = (p) => {
    setCurrent(p);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <section id="projects" className={sectionClass}>
      <style>{'@keyframes scan{0%,100%{transform:translateY(-120%)}50%{transform:translateY(220%)}}'}</style>
      <div className={wrapClass}>
        <SectionHeading label="Projects" title="Featured" accent="work" />

        <div className="flex flex-col gap-8">
          {projects.map((p) => (
            <article key={p.id} data-tilt data-tilt-max="4" className="glass-panel rounded-3xl overflow-hidden grid lg:grid-cols-2">
              <Pipeline steps={p.pipeline} />
              <div className="p-6 sm:p-8 flex flex-col">
                <span className="text-[11px] font-mono uppercase tracking-widest text-ember-600">{p.category}</span>
                <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-stone-900">{p.title}</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    onClick={() => open(p)}
                    aria-haspopup="dialog"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-ember-500 to-ember-600 text-white font-mono font-semibold text-xs hover:shadow-ember transition-shadow"
                  >
                    <Eye className="w-4 h-4" /> VIEW PROJECT
                  </button>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-stone-800 hover:text-stone-900 hover:border-ember-500/40 font-mono text-xs transition-colors"
                  >
                    <Github className="w-4 h-4 text-ember-500" /> SOURCE CODE
                  </a>
                  {p.liveDemo && (
                    <a href={p.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-stone-800 font-mono text-xs">
                      <ExternalLink className="w-4 h-4 text-ember-500" /> LIVE DEMO
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClick={(e) => e.target === dialogRef.current && close()}
        className="w-[min(680px,calc(100vw-32px))] max-h-[88vh] rounded-3xl p-0 bg-white text-stone-900 border border-ember-500/30 shadow-2xl"
      >
        {current && (
          <div className="p-6 sm:p-8 relative">
            <button onClick={close} aria-label="Close project details" className="absolute top-4 right-4 p-2 rounded-xl glass-panel text-stone-700 hover:text-stone-900">
              <X className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono uppercase tracking-widest text-ember-600">{current.category}</span>
            <h3 id="project-dialog-title" className="mt-2 pr-10 font-heading text-2xl sm:text-3xl font-bold text-stone-900">{current.title}</h3>
            <p className="mt-3 text-stone-600 leading-relaxed">{current.description}</p>
            <h4 className="mt-6 font-heading font-bold text-stone-900">Key features</h4>
            <ul className="mt-3 space-y-2">
              {current.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-stone-700">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-ember-500" /> {f}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">{current.tags.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
            <a
              href={current.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-ember-500 to-ember-600 text-white font-mono font-semibold text-xs"
            >
              <Github className="w-4 h-4" /> VIEW SOURCE CODE
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
