import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Sparkles } from 'lucide-react';
import { personal } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const easeOut = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: easeOut },
  }),
};

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-36 bg-[var(--bg)] overflow-hidden">
      {/* ambient */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-[#526BFF] opacity-[0.04] blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="container-shell">
        <SectionHeading
          label="About"
          title="A student of code, curious about everything it can become."
          description="I believe the best technology feels human — thoughtful, useful, and a little bit beautiful."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: identity card */}
          <motion.div
            className="lg:col-span-5"
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-10% 0px' }}
            custom={0}
          >
            <div className="relative group">
              <div className="relative rounded-2xl border border-[var(--border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--panel)_80%,transparent),color-mix(in_srgb,var(--bg)_95%,transparent))] p-6 md:p-8 overflow-hidden">
                {/* decorative corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(82,107,255,0.25),transparent_70%)] pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[radial-gradient(circle,rgba(199,255,77,0.08),transparent_70%)] pointer-events-none" />

                <div className="flex items-start justify-between gap-4 mb-8">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--accent)] uppercase mb-3">
                      The person behind the work
                    </p>
                    <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg)] leading-[1.05]">
                      {personal.firstName}
                      <br />
                      <span className="text-[var(--muted)]">{personal.lastName}.</span>
                    </h3>
                  </div>
                  <div className="w-14 h-14 rounded-xl border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] flex items-center justify-center text-[var(--accent)] font-display font-bold text-lg shrink-0">
                    {personal.firstName[0]}{personal.lastName[0]}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-[var(--accent)]"><GraduationCap size={16} /></span>
                    <div>
                      <p className="text-[13px] text-[var(--fg)] font-medium">{personal.education}</p>
                      <p className="text-[12px] text-[var(--muted)] mt-0.5">{personal.college}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-[var(--accent)]"><MapPin size={16} /></span>
                    <div>
                      <p className="text-[13px] text-[var(--fg)] font-medium">{personal.location}</p>
                      <p className="text-[12px] text-[var(--muted)] mt-0.5">Based in India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-[var(--lime)]"><Sparkles size={16} /></span>
                    <div>
                      <p className="text-[13px] text-[var(--fg)] font-medium">First-year student, always learning</p>
                      <p className="text-[12px] text-[var(--muted)] mt-0.5">Building foundations that last</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--border)] flex items-center justify-between gap-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">Digital Universe / 01</p>
                  <div className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#526BFF]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF4D]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A9099]" />
                  </div>
                </div>
              </div>
              {/* offset border accent */}
              <div className="absolute -z-10 top-3 left-3 right-[-12px] bottom-[-12px] rounded-2xl border border-[var(--border)] opacity-60 hidden md:block" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Right: bio */}
          <div className="lg:col-span-7">
            <div className="space-y-6">
              {personal.bio.map((para, i) => (
                <motion.p
                  key={i}
                  className={`leading-[1.85] ${i === 0 ? 'text-[1.15rem] md:text-[1.35rem] text-[var(--fg)] font-display tracking-[-0.01em]' : 'text-[15px] md:text-[16px] text-[var(--muted)]'}`}
                  variants={reveal}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-10% 0px' }}
                  custom={i + 1}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              className="mt-10"
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-10% 0px' }}
              custom={3}
            >
              <p className="font-mono text-[10px] tracking-[0.28em] text-[var(--muted)] uppercase mb-4">
                Things I'm drawn to
              </p>
              <div className="flex flex-wrap gap-2.5">
                {personal.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_50%,transparent)] text-[13px] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4"
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-10% 0px' }}
              custom={4}
            >
              {[
                { value: 'B.Tech', label: 'CSE + Data Science' },
                { value: 'Year 1', label: 'Of the journey' },
                { value: '∞', label: 'Things to learn' },
              ].map((stat) => (
                <div key={stat.label} className="border-t border-[var(--border)] pt-4">
                  <p className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--muted)] font-mono tracking-[0.02em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
