import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Globe, Brain, Wrench, X, ChevronRight } from 'lucide-react';
import { skillGroups, type Skill, type SkillGroup } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const iconMap = {
  code: Code2,
  web: Globe,
  data: Brain,
  tools: Wrench,
};

function SkillCard({
  skill,
  group,
  isActive,
  onSelect,
}: {
  skill: Skill;
  group: SkillGroup;
  isActive: boolean;
  onSelect: () => void;
}) {
  const Icon = iconMap[group.icon];
  return (
    <button
      onClick={onSelect}
      className={`group relative text-left w-full rounded-xl border p-5 md:p-6 transition-all duration-300 ${
        isActive
          ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_8%,var(--panel))] shadow-[0_0_0_1px_var(--accent),0_20px_60px_rgba(82,107,255,0.12)]'
          : 'border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_60%,transparent)] hover:border-[var(--border-strong)] hover:-translate-y-1'
      }`}
      aria-pressed={isActive}
      aria-label={`View details for ${skill.name}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors duration-300 ${
            isActive ? 'border-[var(--accent)] text-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]' : 'border-[var(--border)] text-[var(--muted)] group-hover:text-[var(--accent)]'
          }`}>
            <Icon size={16} />
          </span>
          <div>
            <h4 className="font-display text-[17px] md:text-[18px] font-semibold tracking-[-0.01em] text-[var(--fg)]">
              {skill.name}
            </h4>
            <p className="text-[11px] font-mono tracking-[0.08em] text-[var(--muted)] mt-0.5 uppercase">
              {group.label}
            </p>
          </div>
        </div>
        <span className={`mt-1 text-[var(--muted)] transition-transform duration-300 ${isActive ? 'rotate-90 text-[var(--accent)]' : 'group-hover:translate-x-1'}`}>
          <ChevronRight size={16} />
        </span>
      </div>
      <p className={`mt-4 text-[13px] leading-relaxed transition-colors duration-300 ${isActive ? 'text-[var(--fg)]/80' : 'text-[var(--muted)]'}`}>
        {skill.description}
      </p>
    </button>
  );
}

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [selected, setSelected] = useState<{ skill: Skill; group: SkillGroup } | null>(null);

  const filteredGroups = activeGroup === 'all'
    ? skillGroups
    : skillGroups.filter((g) => g.id === activeGroup);

  const handleSelect = (skill: Skill, group: SkillGroup) => {
    if (selected?.skill.name === skill.name) {
      setSelected(null);
    } else {
      setSelected({ skill, group });
    }
  };

  return (
    <section id="skills" className="relative py-24 md:py-36 bg-[color-mix(in_srgb,var(--bg)_96%,#050608)] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[10%] left-[-5%] w-[35vw] h-[35vw] rounded-full bg-[#526BFF] opacity-[0.05] blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[25vw] h-[25vw] rounded-full bg-[#C7FF4D] opacity-[0.04] blur-[100px]" />
      </div>

      <div className="container-shell relative">
        <SectionHeading
          label="Skills"
          title="The toolkit I'm building."
          description="A growing set of technologies and fundamentals I'm learning, practicing, and using to bring ideas to life."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10 md:mb-12">
          <button
            onClick={() => setActiveGroup('all')}
            className={`px-4 py-2 rounded-full text-[12px] font-mono tracking-[0.05em] border transition-all duration-300 ${
              activeGroup === 'all'
                ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
            }`}
          >
            All
          </button>
          {skillGroups.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveGroup(g.id)}
              className={`px-4 py-2 rounded-full text-[12px] font-mono tracking-[0.05em] border transition-all duration-300 ${
                activeGroup === g.id
                  ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                  : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Skills grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredGroups.flatMap((group) =>
                group.skills.map((skill, idx) => (
                  <motion.div
                    key={`${group.id}-${skill.name}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-5% 0px' }}
                    transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SkillCard
                      skill={skill}
                      group={group}
                      isActive={selected?.skill.name === skill.name}
                      onSelect={() => handleSelect(skill, group)}
                    />
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                {selected ? (
                  <motion.div
                    key={selected.skill.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="rounded-2xl border border-[var(--border-strong)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_8%,var(--panel)),var(--panel))] p-6 md:p-7"
                  >
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--accent)] uppercase mb-2">
                          {selected.group.label}
                        </p>
                        <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                          {selected.skill.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => setSelected(null)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                        aria-label="Close details"
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <p className="text-[14px] md:text-[15px] leading-[1.8] text-[var(--muted)]">
                      {selected.skill.description}
                    </p>
                    <div className="mt-6 pt-5 border-t border-[var(--border)]">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-2">
                        How I'm learning it
                      </p>
                      <p className="text-[13px] leading-relaxed text-[var(--fg)]/80">
                        Building understanding through coursework, hands-on practice, and personal projects — one concept at a time.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-2xl border border-dashed border-[var(--border)] p-6 md:p-7 min-h-[220px] flex flex-col justify-center"
                  >
                    <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--accent)] uppercase mb-3">
                      Skill detail
                    </p>
                    <p className="font-display text-xl text-[var(--fg)] tracking-[-0.01em] mb-2">
                      Click a skill to explore it.
                    </p>
                    <p className="text-[13px] text-[var(--muted)] leading-relaxed">
                      Each skill here is part of my ongoing learning journey — no inflated percentages, just honest growth.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
