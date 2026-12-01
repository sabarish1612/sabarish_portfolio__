import React from 'react';
import { ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import HeroCanvas from './HeroCanvas';

const SOCIAL = 'p-2.5 rounded-xl glass-panel text-stone-300 hover:text-ember-300 hover:border-ember-500/40 transition-all hover:-translate-y-0.5';

export default function Hero() {
  const { contact } = personalInfo;
  let i = 0;

  return (
    <section id="home" className="relative min-h-[94vh] flex items-center pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <HeroCanvas />
      <div className="hero-floor absolute inset-x-0 bottom-0 h-[38%] -z-10 pointer-events-none" aria-hidden="true">
        <div className="hero-floor-grid" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        {/* Text */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 sm:gap-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 border border-ember-500/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[11px] font-mono font-semibold tracking-widest text-ember-300 uppercase">
              Hello, I'm {personalInfo.name} · Open to entry-level roles
            </span>
          </div>

          <h1
            className="text-3d font-heading text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.05]"
            aria-label={personalInfo.headline.join(' ')}
            style={{ perspective: '600px' }}
          >
            {personalInfo.headline.map((line, li) => (
              <span key={line} className="block" aria-hidden="true">
                {line.split(' ').map((word) => {
                  const idx = i++;
                  const accent = li === 1;
                  return (
                    <React.Fragment key={idx}>
                      <span className={`word ${accent ? 'text-ember-gradient' : ''}`} style={{ '--i': idx }}>{word}</span>{' '}
                    </React.Fragment>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="text-base sm:text-lg font-mono text-ember-300/90 font-medium">
            {personalInfo.degree} | {personalInfo.role}
          </p>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed max-w-xl">{personalInfo.shortBio}</p>

          <div className="flex flex-wrap gap-4 pt-1 w-full sm:w-auto">
            <a
              href="#projects"
              className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-ember-500 to-amber-400 text-black font-mono font-semibold text-xs sm:text-sm shadow-lg shadow-ember-500/25 hover:shadow-ember hover:-translate-y-0.5 transition-all"
            >
              EXPLORE MY PROJECTS
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl glass-panel text-stone-200 hover:text-white font-mono text-xs sm:text-sm hover:border-ember-500/40 hover:-translate-y-0.5 transition-all"
            >
              VIEW RESUME
              <FileText className="w-4 h-4 text-ember-400" />
            </a>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-white/10 w-full">
            <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">Profiles:</span>
            <div className="flex gap-3">
              <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={SOCIAL}><Github className="w-4 h-4" /></a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={SOCIAL}><Linkedin className="w-4 h-4" /></a>
              <a href={`mailto:${contact.email}`} aria-label="Send email" className={SOCIAL}><Mail className="w-4 h-4" /></a>
            </div>
            <span className="ml-auto hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-stone-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> {personalInfo.location}
            </span>
          </div>
        </div>

        {/* Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div data-tilt data-tilt-max="16" className="relative w-full max-w-[310px] sm:max-w-[360px] p-3 rounded-[32px] bg-[#1a120c]/80 border border-white/10 shadow-2xl group">
            <div
              className="absolute -inset-1 rounded-[34px] blur-xl opacity-60 group-hover:opacity-90 transition-opacity bg-gradient-to-r from-ember-500/40 via-amber-400/20 to-rose-500/30 pointer-events-none"
              style={{ transform: 'translateZ(-40px)' }}
            />
            <span className="depth-2 absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-ember-400 rounded-tl-lg z-30 pointer-events-none" />
            <span className="depth-2 absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-ember-400 rounded-tr-lg z-30 pointer-events-none" />
            <span className="depth-2 absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-amber-300 rounded-bl-lg z-30 pointer-events-none" />
            <span className="depth-2 absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-amber-300 rounded-br-lg z-30 pointer-events-none" />

            <div className="depth-3 absolute -left-5 sm:-left-10 top-10 z-40 pointer-events-none" aria-hidden="true">
              <div className="animate-float-slow px-3 py-1.5 rounded-xl bg-black/90 border border-ember-400/40 shadow-ember text-[11px] font-mono font-semibold text-ember-300">
                {'</>'} Python
              </div>
            </div>
            <div className="depth-3 absolute -right-4 sm:-right-8 bottom-16 z-40 pointer-events-none" aria-hidden="true">
              <div className="animate-float-slow px-3 py-1.5 rounded-xl bg-black/90 border border-amber-300/40 text-[11px] font-mono font-semibold text-amber-200" style={{ animationDelay: '-3.5s' }}>
                AI &amp; ML
              </div>
            </div>
            <div className="depth-3 absolute -right-3 sm:-right-6 top-6 z-40 pointer-events-none" aria-hidden="true">
              <div className="animate-float-slow px-3 py-1.5 rounded-xl bg-black/90 border border-rose-400/40 text-[11px] font-mono font-semibold text-rose-300" style={{ animationDelay: '-1.8s' }}>
                OpenCV
              </div>
            </div>

            <div className="depth-1 relative rounded-[24px] overflow-hidden bg-black aspect-[4/5]">
              <img
                src="./assets/profile.jpg"
                alt="Portrait of Sabarish S in a black suit and tie"
                width="640"
                height="857"
                fetchpriority="high"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-950/30 via-transparent to-white/10 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
