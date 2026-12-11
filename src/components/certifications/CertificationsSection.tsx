import { useState, useRef, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronDown, ExternalLink, BadgeCheck } from 'lucide-react';
import { certifications } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

function CertCard() {
  const cert = certifications[0];
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
  };
  const handleLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-[980px]"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="transition-transform duration-300 ease-out will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative rounded-2xl border border-[var(--border-strong)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--panel)_90%,#1a2035),color-mix(in_srgb,var(--bg)_95%,#0a0c12))] overflow-hidden">
          {/* metallic sheen */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_65%)]" />
            <div className="absolute top-0 left-[20%] w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            <div className="absolute top-0 left-[60%] w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#526BFF]/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
            <div className="md:col-span-7 p-7 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] border border-[color-mix(in_srgb,var(--accent)_30%,transparent)] text-[var(--accent)]">
                  <Award size={20} />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--accent)] uppercase">Certification</p>
                  <p className="text-[12px] text-[var(--muted)] mt-0.5">Verified learning</p>
                </div>
              </div>

              <p className="font-mono text-[11px] tracking-[0.15em] text-[var(--muted)] uppercase mb-3">
                {cert.issuer} <span className="text-[var(--border-strong)] mx-2">/</span> {cert.platform}
              </p>
              <h3 className="font-display text-[clamp(1.6rem,3.5vw,2.8rem)] leading-[1.05] tracking-[-0.03em] font-semibold text-[var(--fg)] max-w-[560px]">
                {cert.title}
              </h3>
              <p className="mt-5 text-[14px] md:text-[15px] leading-[1.85] text-[var(--muted)] max-w-[560px]">
                {cert.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setExpanded((v) => !v)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-strong)] text-[13px] font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
                  aria-expanded={expanded}
                >
                  <span>{expanded ? 'Hide details' : 'View details'}</span>
                  <ChevronDown size={15} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                </button>
                {cert.credentialUrl && cert.credentialUrl !== '#' && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  >
                    <span>View credential</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>

              <AnimatePresence>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-6 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-2">Issuer</p>
                        <p className="text-[14px] text-[var(--fg)]">{cert.issuer}</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-2">Platform</p>
                        <p className="text-[14px] text-[var(--fg)]">{cert.platform}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-2">What it covers</p>
                        <p className="text-[14px] text-[var(--muted)] leading-relaxed">
                          Core concepts behind artificial intelligence, how AI systems work, and how AI is applied in the real world.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="md:col-span-5 relative min-h-[260px] md:min-h-full border-t md:border-t-0 md:border-l border-[var(--border)] bg-[color-mix(in_srgb,#0a0d14_80%,transparent)] p-6 md:p-8 flex items-center justify-center">
              <div className="relative w-full max-w-[360px]">
                <div className="absolute -inset-4 bg-[radial-gradient(circle_at_center,rgba(82,107,255,0.18),transparent_70%)] blur-xl pointer-events-none" aria-hidden="true" />
                <div className="relative rounded-lg border border-[var(--border)] overflow-hidden shadow-2xl bg-[#0f121a]">
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate preview`}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-[var(--bg)] border border-[var(--border-strong)] rounded-full px-3 py-1.5 flex items-center gap-2 shadow-lg">
                  <BadgeCheck size={14} className="text-[#C7FF4D]" />
                  <span className="font-mono text-[9px] tracking-[0.12em] text-[var(--fg)] uppercase">Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-[12px] text-[var(--muted)] font-mono tracking-[0.02em]">
        More certifications can be added here as the journey continues.
      </p>
    </motion.div>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 md:py-36 bg-[color-mix(in_srgb,var(--bg)_97%,#05070c)] overflow-hidden">
      <div className="absolute left-[-10%] top-[20%] w-[30vw] h-[30vw] rounded-full bg-[#C7FF4D] opacity-[0.03] blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="container-shell">
        <SectionHeading
          label="Certification"
          title="Learning, validated."
          description="A milestone in my AI learning journey — and the first of many."
        />
        <CertCard />
      </div>
    </section>
  );
}
