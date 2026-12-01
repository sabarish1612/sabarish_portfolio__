import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Certificates', id: 'certificates' },
  { name: 'Process', id: 'process' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll spy
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    // At the very bottom, Contact is the active section
    const onBottom = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) setActive('contact');
    };
    window.addEventListener('scroll', onBottom, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onBottom);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 px-4 sm:px-8 py-3.5 transition-all duration-300 ${
        scrolled ? 'bg-white/85 backdrop-blur-xl border-b border-ember-500/20 shadow-lg shadow-stone-900/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <a href="#home" className="group flex items-center gap-3">
          <span className="relative w-9 h-9 rounded-xl p-[1.5px] bg-gradient-to-tr from-ember-500 via-amber-400 to-rose-500 shadow-md shadow-ember-500/30">
            <img src="./assets/profile.jpg" alt="" width="36" height="36" className="w-full h-full object-cover object-top rounded-[10px]" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading font-bold tracking-wider text-base sm:text-lg text-stone-900 flex items-center gap-1.5">
              {personalInfo.name.toUpperCase()}
              <span className="w-1.5 h-1.5 rounded-full bg-ember-400 animate-pulse" />
            </span>
            <span className="text-[10px] text-ember-600 font-mono tracking-widest uppercase">Python • AI &amp; ML</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1 glass-panel px-3 py-1.5 rounded-full">
          {LINKS.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3.5 py-1.5 text-xs font-mono rounded-full transition-colors ${
                  isActive ? 'text-ember-600 bg-ember-500/10 font-semibold' : 'text-stone-700 hover:text-stone-900 hover:bg-ember-500/5'
                }`}
              >
                {l.name.toUpperCase()}
                {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-gradient-to-r from-ember-500 to-amber-300" />}
              </a>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={personalInfo.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono text-stone-700 hover:text-stone-900 glass-panel hover:border-ember-500/40 rounded-full transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-ember-500" /> Resume
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-semibold text-white rounded-full bg-gradient-to-r from-ember-500 to-ember-600 hover:shadow-ember transition-shadow"
          >
            LET'S TALK
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="lg:hidden p-2 rounded-xl glass-panel text-stone-700 hover:text-stone-900"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="lg:hidden mt-3 p-4 rounded-2xl bg-white/95 backdrop-blur-2xl border border-ember-500/30 shadow-2xl flex flex-col gap-1">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`px-4 py-2.5 text-xs font-mono rounded-xl flex justify-between transition-colors ${
                active === l.id ? 'text-ember-600 bg-ember-500/10' : 'text-stone-700 hover:text-ember-600 hover:bg-ember-500/10'
              }`}
            >
              <span>{l.name.toUpperCase()}</span>
              <span className="text-stone-500">→</span>
            </a>
          ))}
          <a
            href={personalInfo.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-semibold text-white rounded-xl bg-gradient-to-r from-ember-500 to-ember-600"
          >
            <FileText className="w-4 h-4" /> VIEW RESUME
          </a>
        </nav>
      )}
    </header>
  );
}
