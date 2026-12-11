import { motion } from 'framer-motion';
import { journey } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export function JourneySection() {
  return (
    <section id="journey" className="relative py-24 md:py-36 bg-[var(--bg)] overflow-hidden">
      <div className="absolute right-[5%] top-[10%] w-[25vw] h-[25vw] rounded-full bg-[#526BFF] opacity-[0.05] blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="container-shell">
        <SectionHeading
          label="Journey"
          title="Every expert was once a beginner."
          description="A snapshot of where I started, what I'm learning, and where I'm headed."
        />

        <div className="relative max-w-[980px]">
          {/* vertical line */}
          <div className="absolute left-[19px] md:left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-[#526BFF] via-[rgba(82,107,255,0.35)] to-[rgba(199,255,77,0.35)]" aria-hidden="true" />

          <div className="space-y-6 md:space-y-8">
            {journey.map((item, index) => {
              const isLast = index === journey.length - 1;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-8% 0px' }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-14 md:pl-20"
                >
                  {/* node */}
                  <div className="absolute left-0 top-1 md:top-2 flex items-center justify-center">
                    <span
                      className={`relative flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-full border font-mono text-[10px] md:text-[11px] tracking-[0.05em] ${
                        isLast
                          ? 'border-[#C7FF4D] text-[#C7FF4D] bg-[color-mix(in_srgb,#C7FF4D_8%,var(--bg))]'
                          : 'border-[var(--border-strong)] text-[var(--accent)] bg-[var(--bg)]'
                      }`}
                    >
                      {item.stage}
                      {isLast && (
                        <span className="absolute inset-0 rounded-full border border-[#C7FF4D] animate-ping opacity-20" />
                      )}
                    </span>
                  </div>

                  <div className={`group rounded-2xl border p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 ${
                    isLast
                      ? 'border-[color-mix(in_srgb,#C7FF4D_30%,var(--border))] bg-[linear-gradient(135deg,color-mix(in_srgb,#C7FF4D_5%,var(--panel)),var(--panel))]'
                      : 'border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_55%,transparent)] hover:border-[var(--border-strong)]'
                  }`}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase">
                        Stage {item.stage}
                      </p>
                      {isLast && (
                        <span className="font-mono text-[9px] tracking-[0.18em] text-[#C7FF4D] uppercase border border-[#C7FF4D]/30 px-2.5 py-1 rounded-full">
                          In progress
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[14px] md:text-[15px] leading-[1.85] text-[var(--muted)] max-w-[720px]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
