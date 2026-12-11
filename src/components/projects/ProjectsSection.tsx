import { useState, useRef, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Plus } from 'lucide-react';
import { projects, type Project } from '../../data/portfolio';
import { GitHubIcon } from '../ui/BrandIcons';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectModal } from './ProjectModal';

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 8;
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  const isConcept = project.status === 'concept';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_65%,transparent)] overflow-hidden transition-transform duration-300 ease-out will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <button
          onClick={onOpen}
          className="block w-full text-left"
          aria-label={`Open details for ${project.title}`}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-[#10121a]">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/10 to-transparent opacity-70" />
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/90 bg-black/30 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
                PROJECT {project.number}
              </span>
              {isConcept && (
                <span className="font-mono text-[10px] tracking-[0.15em] text-[#C7FF4D] bg-black/30 backdrop-blur-md border border-[#C7FF4D]/30 px-3 py-1.5 rounded-full">
                  COMING SOON
                </span>
              )}
            </div>
            <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#526BFF] group-hover:border-[#526BFF] group-hover:scale-110">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </button>

        <div className="p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl md:text-[1.7rem] font-semibold tracking-[-0.02em] text-[var(--fg)]">
                {project.title}
              </h3>
              <p className="mt-2 text-[14px] text-[var(--muted)] leading-relaxed">
                {project.tagline}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full border border-[var(--border)] text-[11px] font-mono tracking-[0.03em] text-[var(--muted)]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[var(--border)] flex items-center justify-between gap-4">
            <button
              onClick={onOpen}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300 group/btn"
            >
              <span>View project</span>
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>
            <div className="flex items-center gap-2">
              {project.githubUrl && project.githubUrl !== '#' && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                  aria-label={`${project.title} GitHub`}
                >
                  <GitHubIcon size={15} />
                </a>
              )}
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                  aria-label={`${project.title} live demo`}
                >
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 md:py-36 bg-[var(--bg)] overflow-hidden">
      <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#526BFF] opacity-[0.04] blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-4">
          <SectionHeading
            label="Projects"
            title="Things I've built so far."
            description="Small beginnings, real learning. Each project is a step forward in my journey as a builder."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-7">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={() => setActiveProject(project)}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 md:mt-14 flex items-center gap-4 p-5 md:p-6 rounded-xl border border-dashed border-[var(--border)] text-[var(--muted)]"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] text-[var(--accent)] shrink-0">
            <Plus size={18} />
          </span>
          <p className="text-[14px] leading-relaxed">
            More projects on the way. This space will grow as I keep building, experimenting, and learning.
          </p>
        </motion.div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
