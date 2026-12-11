import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, Sparkles } from 'lucide-react';

type Props = {
  open: boolean;
  onClose: () => void;
};

const LINES = [
  { prefix: '>', text: 'initializing creators_room...' },
  { prefix: '>', text: 'loading mindset: curiosity + consistency' },
  { prefix: '>', text: 'status: just getting started' },
];

export function CreatorsRoom({ open, onClose }: Props) {
  const [revealedLines, setRevealedLines] = useState(0);
  const [spark, setSpark] = useState(false);
  const [sparkCount, setSparkCount] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      setRevealedLines(0);
      setSpark(false);
      setSparkCount(0);
      return;
    }
    setRevealedLines(0);
    const timers: number[] = [];
    LINES.forEach((_, i) => {
      timers.push(window.setTimeout(() => setRevealedLines(i + 1), 500 + i * 500));
    });
    return () => timers.forEach(clearTimeout);
  }, [open]);

  const triggerSpark = () => {
    setSpark(true);
    setSparkCount((c) => c + 1);
    window.setTimeout(() => setSpark(false), 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[450] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-label="The Creator's Room"
        >
          <button
            className="absolute inset-0 bg-[#05070a]/90 backdrop-blur-md"
            onClick={onClose}
            aria-label="Close creator's room"
            tabIndex={-1}
          />
          <motion.div
            className="relative z-[2] w-full max-w-[860px] rounded-2xl border border-[#2a3a2a] bg-[#0a0f0a] overflow-hidden shadow-[0_30px 120px_rgba(0,0,0,0.7)]"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Terminal header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#1e2e1e] bg-[#0d140d]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f6d]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd5e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4cd964]" />
                </div>
                <div className="flex items-center gap-2 text-[#9ad49a] font-mono text-[11px] tracking-[0.08em]">
                  <Terminal size={14} />
                  <span>creators_room.sh</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#2a3a2a] text-[#7fa87f] hover:text-[#c7ff4d] hover:border-[#3a5a3a] transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 md:p-10 font-mono relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle_at_top_right,rgba(199,255,77,0.08),transparent_70%)] pointer-events-none" aria-hidden="true" />

              <p className="text-[11px] tracking-[0.25em] text-[#6f9a6f] uppercase mb-6">
                // The Creator's Room
              </p>

              <div className="space-y-3 min-h-[96px]">
                {LINES.slice(0, revealedLines).map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[13px] md:text-[14px] text-[#9ad49a]"
                  >
                    <span className="text-[#C7FF4D] mr-2">{line.prefix}</span>
                    {line.text}
                  </motion.p>
                ))}
                {revealedLines < LINES.length && (
                  <span className="inline-block w-2 h-4 bg-[#C7FF4D] animate-pulse align-middle" />
                )}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: revealedLines >= LINES.length ? 1 : 0, y: revealedLines >= LINES.length ? 0 : 10 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-10"
              >
                <p className="font-display text-[clamp(1.5rem,4vw,2.8rem)] leading-[1.15] tracking-[-0.02em] text-[#f0f5f0] max-w-[700px]">
                  "Every expert was once a beginner.
                  <span className="text-[#C7FF4D]"> I'm just getting started.</span>"
                </p>
                <p className="mt-5 text-[12px] text-[#6f9a6f] tracking-[0.02em]">
                  — Mohamad Seliya
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: revealedLines >= LINES.length ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-10 pt-6 border-t border-[#1e2e1e] flex flex-wrap items-center gap-4"
              >
                <button
                  onClick={triggerSpark}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#355235] bg-[#101a10] text-[#C7FF4D] font-mono text-[12px] tracking-[0.04em] hover:bg-[#162416] hover:border-[#4a7a4a] transition-colors duration-300"
                >
                  <Sparkles size={15} />
                  <span>run: keep_building()</span>
                </button>
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-[#8aaa8a] font-mono text-[12px] tracking-[0.04em] hover:text-[#d8e8d8] transition-colors duration-300"
                >
                  <span>return to portfolio</span>
                </button>

                <span className="ml-auto font-mono text-[11px] text-[#5f7a5f]">
                  builds_triggered: {sparkCount}
                </span>
              </motion.div>

              {/* Spark animation */}
              <AnimatePresence>
                {spark && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 18 }).map((_, i) => (
                      <motion.span
                        key={i}
                        className="absolute rounded-full"
                        style={{
                          width: 4 + (i % 3) * 2,
                          height: 4 + (i % 3) * 2,
                          left: '50%',
                          top: '65%',
                          backgroundColor: i % 3 === 0 ? '#C7FF4D' : i % 3 === 1 ? '#526BFF' : '#9ad49a',
                        }}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{
                          x: (Math.cos((i / 18) * Math.PI * 2) * (80 + (i % 5) * 30)),
                          y: (Math.sin((i / 18) * Math.PI * 2) * (50 + (i % 4) * 20)),
                          opacity: 0,
                          scale: 0.2,
                        }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                      />
                    ))}
                    <motion.div
                      className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#C7FF4D]/40"
                      initial={{ scale: 0.2, opacity: 0.8 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
