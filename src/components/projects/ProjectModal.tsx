import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/portfolio';
import { GitHubIcon } from '../ui/BrandIcons';

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  useEffect(() => {
    if (project) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [project]);

  const hasGithub = project?.githubUrl && project.githubUrl !== '#';
  const hasLive = project?.liveUrl && project.liveUrl !== '#';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[400] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          aria-modal="true"
          role="dialog"
          aria-label={`${project.title} details`}
        >
          <button
            className="absolute inset-0 bg-[#050608]/80 backdrop-blur-md"
            onClick={onClose}
            aria-label="Close project details"
            tabIndex={-1}
          />
          <motion.div
            className="relative z-[2] w-full max-w-[1100px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] shadow-[0_30px_120px_rgba(0,0,0,0.6)]"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-black/60 transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative bg-[#0f1118] min-h-[280px] lg:min-h-full">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent lg:bg-gradient-to-r" />
                <div className="absolute top-5 left-5">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/90 bg-black/30 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
                    PROJECT {project.number}
                  </span>
                </div>
              </div>

              <div className="p-7 md:p-10 lg:p-12">
                <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--accent)] uppercase mb-4">
                  {project.status === 'concept' ? 'Concept / Coming Soon' : 'Featured Project'}
                </p>
                <h3 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-[0.95] tracking-[-0.03em] font-semibold text-[var(--fg)]">
                  {project.title}
                </h3>
                <p className="mt-5 text-[15px] md:text-[16px] leading-[1.85] text-[var(--muted)]">
                  {project.description}
                </p>

                <div className="mt-8">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-3">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span key={t} className="px-3 py-1.5 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_60%,transparent)] text-[12px] font-mono text-[var(--fg)]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-3">
                    My contribution
                  </p>
                  <p className="text-[14px] leading-[1.8] text-[var(--muted)]">
                    {project.contribution}
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
                  {hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--fg)] text-[var(--bg)] text-[13px] font-semibold hover:bg-[var(--accent)] hover:text-white transition-colors duration-300"
                    >
                      <GitHubIcon size={15} />
                      <span>View Code</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border)] text-[var(--muted)] text-[13px] font-medium">
                      <GitHubIcon size={15} />
                      <span>GitHub link coming soon</span>
                    </span>
                  )}

                  {hasLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-strong)] text-[var(--fg)] text-[13px] font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
                    >
                      <ExternalLink size={15} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border)] text-[var(--muted)] text-[13px] font-medium">
                      <ExternalLink size={15} />
                      <span>Live demo coming soon</span>
                    </span>
                  )}
                </div>

                <p className="mt-6 text-[11px] text-[var(--muted)] font-mono tracking-[0.02em]">
                  Screenshot and links are placeholders where not yet provided.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
