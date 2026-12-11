import { ArrowUpRight, Mail, RotateCcw } from 'lucide-react';
import { personal } from '../../data/portfolio';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';

type Props = {
  onOpenEasterEgg: () => void;
  onReplayIntro: () => void;
};

export function Footer({ onOpenEasterEgg, onReplayIntro }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_94%,#000)]">
      <div className="container-shell py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-strong)] text-[var(--accent)] font-display font-bold text-sm">
                MS
              </span>
              <div>
                <p className="font-display font-semibold text-lg tracking-[-0.01em] text-[var(--fg)]">
                  {personal.name}
                </p>
                <p className="text-xs text-[var(--muted)] font-mono tracking-[0.04em] mt-0.5">
                  {personal.location}
                </p>
              </div>
            </div>
            <p className="text-[var(--muted)] text-[15px] leading-relaxed max-w-sm">
              A first-year CS & Data Science student building at the intersection of
              logic, creativity, and curiosity.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase mb-5">
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'Journey', href: '#journey' },
                { label: 'Contact', href: '#contact' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[14px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-[var(--accent)] transition-all duration-300" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase mb-5">
              Connect
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-[14px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors inline-flex items-center gap-2"
                >
                  <Mail size={14} className="text-[var(--accent)]" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors inline-flex items-center gap-2"
                >
                  <LinkedInIcon size={14} className="text-[var(--accent)]" />
                  LinkedIn
                  <ArrowUpRight size={12} className="opacity-50" />
                </a>
              </li>
              <li>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors inline-flex items-center gap-2"
                >
                  <GitHubIcon size={14} className="text-[var(--accent)]" />
                  GitHub
                  <ArrowUpRight size={12} className="opacity-50" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[var(--muted)] font-mono tracking-[0.02em] flex items-center gap-2">
            <span>© {year} {personal.name}.</span>
            <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
            <span className="hidden sm:inline">Designed & built with curiosity.</span>
            <button
              onClick={onOpenEasterEgg}
              className="ml-1 inline-flex items-center justify-center w-5 h-5 text-[10px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-300 opacity-40 hover:opacity-100"
              aria-label="Open the creator's room"
              title="?"
            >
              ◇
            </button>
          </p>
          <button
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 text-[12px] font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors duration-300"
          >
            <RotateCcw size={13} />
            Replay the intro
          </button>
        </div>
      </div>

      {/* Big background word */}
      <div className="absolute bottom-0 right-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <p className="font-display font-bold text-[18vw] md:text-[12vw] leading-[0.8] tracking-[-0.05em] text-[var(--fg)] opacity-[0.018] translate-y-[20%] translate-x-[5%]">
          SELIYA
        </p>
      </div>
    </footer>
  );
}
