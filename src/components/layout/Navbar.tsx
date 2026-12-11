import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, RotateCcw } from 'lucide-react';
import { navLinks, personal } from '../../data/portfolio';

type Props = {
  onReplayIntro: () => void;
  dark: boolean;
  onToggleTheme: () => void;
  introDone: boolean;
};

export function Navbar({ onReplayIntro, dark, onToggleTheme, introDone }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(id);
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 900) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  const goTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[200] transition-all duration-500 ${
        scrolled || open
          ? 'bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl border-b border-[var(--border)]'
          : 'bg-transparent border-b border-transparent'
      } ${introDone ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
      style={{ transitionProperty: 'transform, opacity, background-color, border-color' }}
    >
      <nav className="container-shell h-[72px] md:h-[80px] flex items-center justify-between gap-6">
        <a
          href="#hero"
          className="group flex items-center gap-3 relative z-[5]"
          onClick={(e) => { e.preventDefault(); goTo('#hero'); }}
          aria-label="Go to top"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-strong)] text-[var(--accent)] font-display font-bold text-sm tracking-tight group-hover:border-[var(--accent)] transition-colors duration-300">
            MS
          </span>
          <span className="hidden sm:inline font-display font-semibold text-[15px] tracking-[-0.01em] text-[var(--fg)]">
            {personal.firstName.toLowerCase()}
            <span className="text-[var(--accent)]">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden min-[900px]:flex items-center gap-1">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = active === id;
            return (
              <button
                key={link.href}
                onClick={() => goTo(link.href)}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 ${
                  isActive ? 'text-[var(--fg)]' : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-4 right-4 h-px bg-[var(--accent)] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="hidden min-[900px]:flex items-center gap-3">
          <button
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 px-3 py-2 text-[12px] font-mono tracking-[0.04em] text-[var(--muted)] hover:text-[var(--fg)] transition-colors duration-300"
            aria-label="Replay intro animation"
            title="Replay intro"
          >
            <RotateCcw size={14} />
            <span className="hidden lg:inline">REPLAY</span>
          </button>
          <button
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-all duration-300"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Light mode' : 'Dark mode'}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); goTo('#contact'); }}
            className="ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--fg)] text-[var(--bg)] text-[13px] font-semibold tracking-[0.01em] hover:bg-[var(--accent)] hover:text-white transition-colors duration-300"
          >
            Let's talk
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex min-[900px]:hidden items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] text-[var(--muted)]"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] text-[var(--fg)]"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`min-[900px]:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'max-h-[480px] border-t border-[var(--border)]' : 'max-h-0'
        }`}
      >
        <div className="container-shell py-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => goTo(link.href)}
              className="text-left py-3 text-[15px] font-display font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 mt-2 border-t border-[var(--border)] flex items-center gap-4">
            <button
              onClick={() => { onReplayIntro(); setOpen(false); }}
              className="inline-flex items-center gap-2 py-2 text-[13px] font-mono text-[var(--muted)] hover:text-[var(--fg)]"
            >
              <RotateCcw size={14} /> Replay intro
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
