import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowDown, Download, ArrowRight } from 'lucide-react';
import { personal } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';

const HeroScene = lazy(() => import('./HeroScene').then((m) => ({ default: m.HeroScene })));

function hasWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

function StaticOrbFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
      <div className="relative w-[min(70vw,560px)] aspect-square">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#8a9bb5] via-[#4a5a8a] to-[#141828] opacity-80"
             style={{ boxShadow: '0 0 120px rgba(82,107,255,0.35), inset -30px -30px 80px rgba(0,0,0,0.6), inset 20px 20px 60px rgba(180,200,255,0.2)' }} />
        <div className="absolute inset-[8%] rounded-full border border-[#526BFF]/30" />
        <div className="absolute inset-[-10%] rounded-full border border-[#C7FF4D]/20 rotate-[20deg]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] rounded-full bg-[#526BFF]/10 blur-[60px]" />
      </div>
    </div>
  );
}

export function HeroSection({ introDone }: { introDone: boolean }) {
  const [webgl, setWebgl] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setWebgl(hasWebGL());
    setMounted(true);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden bg-[#08090D]"
    >
      {/* Background layers */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_65%_45%,rgba(82,107,255,0.18),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_75%_60%,rgba(199,255,77,0.06),transparent_70%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-[#08090D] to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-[20%] bg-gradient-to-b from-[#08090D]/60 to-transparent" />
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '120px 120px',
          }}
        />
      </div>

      {/* 3D Scene */}
      <div className="absolute inset-0 z-[1] pointer-events-none md:pointer-events-auto">
        {mounted && webgl ? (
          <Suspense fallback={<StaticOrbFallback />}>
            <div className="absolute right-[-15%] sm:right-[-10%] md:right-[-5%] top-[2%] sm:top-[5%] md:top-0 w-[95%] sm:w-[85%] md:w-[65%] h-[58%] sm:h-[65%] md:h-full opacity-60 sm:opacity-75 md:opacity-90">
              <HeroScene className="w-full h-full" />
            </div>
          </Suspense>
        ) : mounted ? (
          <div className="absolute right-[-10%] top-[8%] w-[85%] md:w-[55%] h-[60%] md:h-[70%] opacity-70 md:opacity-100">
            <StaticOrbFallback />
          </div>
        ) : null}
      </div>

      {/* Content */}
      <div className="container-shell relative z-[10] pt-28 md:pt-32 pb-20 md:pb-24">
        <div className="max-w-[980px]">
          <div
            className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              introDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: introDone ? '150ms' : '0ms' }}
          >
            <p className="section-label mb-8">
              <span>{personal.role.split('|')[0].trim()}</span>
            </p>
          </div>

          <div className="overflow-hidden">
            <h1
              className={`font-display font-bold tracking-[-0.045em] leading-[0.86] text-[clamp(3.2rem,10.5vw,9.5rem)] text-[#F5F6F8] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                introDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60%]'
              }`}
              style={{ transitionDelay: introDone ? '250ms' : '0ms' }}
            >
              <span className="block">MOHAMAD</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#526BFF] via-[#7f93ff] to-[#aab6ff]">
                SELIYA.
              </span>
            </h1>
          </div>

          <div
            className={`mt-8 md:mt-10 max-w-[720px] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              introDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: introDone ? '450ms' : '0ms' }}
          >
            <p className="font-display text-[clamp(1.05rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] text-[#E6E8EC] font-medium">
              {personal.tagline.toUpperCase()}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <p className="font-mono text-[11px] md:text-[12px] tracking-[0.28em] text-[#8A9099] uppercase">
                {personal.subtitle}
              </p>
              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#526BFF]" />
              <p className="font-mono text-[11px] md:text-[12px] tracking-[0.18em] text-[#8A9099]">
                {personal.location}
              </p>
            </div>
          </div>

          <div
            className={`mt-10 md:mt-12 flex flex-wrap items-center gap-4 md:gap-5 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              introDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: introDone ? '600ms' : '0ms' }}
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="group relative inline-flex items-center gap-3 px-7 md:px-8 py-4 bg-[#526BFF] text-white rounded-full font-display text-[14px] font-semibold tracking-[0.01em] hover:bg-[#6a80ff] transition-colors duration-300"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href={personal.resumeUrl}
              download="Mohamad-Seliya-Resume.pdf"
              className="group inline-flex items-center gap-3 px-7 md:px-8 py-4 bg-transparent text-[#F5F6F8] rounded-full font-display text-[14px] font-semibold tracking-[0.01em] border border-[rgba(255,255,255,0.22)] hover:border-[#C7FF4D] hover:text-[#C7FF4D] transition-colors duration-300"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={`absolute left-6 md:left-10 lg:left-20 bottom-6 md:bottom-10 right-6 md:right-10 lg:right-20 flex items-end justify-between gap-6 transition-all duration-1000 ${
            introDone ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: introDone ? '900ms' : '0ms' }}
        >
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-3 text-[#8A9099] hover:text-[#F5F6F8] transition-colors duration-300"
            aria-label="Scroll to about section"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(255,255,255,0.15)] group-hover:border-[#526BFF] transition-colors duration-300">
              <ArrowDown size={16} className="animate-bounce" style={{ animationDuration: '1.8s' }} />
            </span>
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase hidden sm:inline">Scroll</span>
          </button>

          <div className="hidden md:flex items-center gap-6 text-[#6d7280] font-mono text-[10px] tracking-[0.2em] uppercase">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF4D] animate-pulse" />
              Open to learning
            </span>
            <span className="text-[#3a3f4a]">/</span>
            <span>Portfolio 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
