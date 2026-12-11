import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { personal } from '../../data/portfolio';

type Props = {
  onComplete: () => void;
};

type CursorDef = {
  id: string;
  name: string;
  color: string;
  x: number; // start x (%)
  y: number; // start y (%)
};

const CURSORS: CursorDef[] = [
  { id: 'c1', name: 'DESIGNER_01', color: '#FF6B9D', x: -8, y: 10 },
  { id: 'c2', name: 'PIXEL_MASTER', color: '#526BFF', x: 108, y: 15 },
  { id: 'c3', name: 'CODE_ARCHITECT', color: '#C7FF4D', x: -5, y: 70 },
  { id: 'c4', name: 'MOTION_LAB', color: '#6EE7FF', x: 105, y: 75 },
  { id: 'c5', name: 'CREATIVE_07', color: '#FFB86B', x: 50, y: -10 },
  { id: 'c6', name: 'UI_EXPLORER', color: '#B28DFF', x: 20, y: 110 },
  { id: 'c7', name: 'DIGITAL_ARTIST', color: '#FF7A7A', x: 80, y: 110 },
  { id: 'c8', name: 'TYPE_SMITH', color: '#7CFFB2', x: 110, y: 45 },
  { id: 'c9', name: 'LAYOUT_PRO', color: '#FFD86B', x: -10, y: 40 },
  { id: 'c10', name: 'GRID_MAKER', color: '#8AD0FF', x: 30, y: -8 },
  { id: 'c11', name: 'COLOR_LAB', color: '#FF9FE5', x: 70, y: -6 },
  { id: 'c12', name: 'FRAME_09', color: '#A3FF6B', x: 105, y: 90 },
  { id: 'c13', name: 'DETAIL_DEV', color: '#6BFFD8', x: -6, y: 90 },
  { id: 'c14', name: 'RENDER_BOT', color: '#FFAA5C', x: 50, y: 112 },
  { id: 'c15', name: 'FINISHER_X', color: '#E0E0E0', x: 110, y: 5 },
];

// (mobile detection handled inline where needed)

export function IntroOverlay({ onComplete }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    tlRef.current?.kill();
    const el = rootRef.current;
    if (el) {
      gsap.to(el, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete,
      });
    } else {
      onComplete();
    }
  };

  useLayoutEffect(() => {
    if (finishedRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });
      tlRef.current = tl;

      // Initial states
      gsap.set('.intro-word', { y: 60, opacity: 0 });
      gsap.set('.intro-sub', { y: 20, opacity: 0 });
      gsap.set('.intro-progress-fill', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.intro-skip', { opacity: 0 });
      gsap.set('.build-frame', { opacity: 0, scale: 0.96 });
      gsap.set('.bf-nav', { opacity: 0, y: -20 });
      gsap.set('.bf-hero-label', { opacity: 0, y: 16 });
      gsap.set('.bf-name-line', { opacity: 0, y: 60 });
      gsap.set('.bf-tagline', { opacity: 0, y: 20 });
      gsap.set('.bf-sub', { opacity: 0, y: 20 });
      gsap.set('.bf-project', { opacity: 0, y: 30, scale: 0.96 });
      gsap.set('.bf-skill', { opacity: 0, scale: 0.8 });
      gsap.set('.bf-contact', { opacity: 0, y: 20 });
      gsap.set('.bf-footer', { opacity: 0 });
      gsap.set('.swarm-cursor', { opacity: 0, scale: 0.5 });
      gsap.set('.intro-particle', { opacity: 0 });
      gsap.set('.intro-final-name', { opacity: 0, scale: 0.92 });
      gsap.set('.intro-final-tag', { opacity: 0, y: 10 });

      // LOADING PHASE
      tl.to('.intro-skip', { opacity: 1, duration: 0.6 }, 0.2);
      tl.to('.intro-particle', {
        opacity: 0.7,
        duration: 1.2,
        stagger: { each: 0.03, from: 'random' },
      }, 0.1);
      tl.to('.intro-word', { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, 0.3);
      tl.to('.intro-sub', { y: 0, opacity: 1, duration: 0.8 }, 0.7);
      tl.to('.intro-progress-fill', { scaleX: 1, duration: 1.8, ease: 'power1.inOut' }, 0.5);

      // Transition to build scene
      tl.to('.intro-loader-block', { y: -40, opacity: 0, duration: 0.7, ease: 'power3.in' }, 2.4);
      tl.to('.build-frame', { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }, 2.7);

      // If reduced motion: skip the swarm choreography, do a simple reveal
      if (reduced) {
        tl.to('.bf-nav', { opacity: 1, y: 0, duration: 0.5 }, 2.9);
        tl.to('.bf-hero-label', { opacity: 1, y: 0, duration: 0.4 }, 3.0);
        tl.to('.bf-name-line', { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, 3.1);
        tl.to('.bf-tagline', { opacity: 1, y: 0, duration: 0.4 }, 3.4);
        tl.to('.bf-sub', { opacity: 1, y: 0, duration: 0.4 }, 3.5);
        tl.to('.bf-project', { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08 }, 3.6);
        tl.to('.bf-skill', { opacity: 1, scale: 1, duration: 0.3, stagger: 0.04 }, 3.8);
        tl.to('.bf-contact', { opacity: 1, y: 0, duration: 0.4 }, 4.0);
        tl.to('.intro-final-tag', { opacity: 1, y: 0, duration: 0.5 }, 4.2);
        tl.to({}, { duration: 0.8 }); // pause
        tl.call(() => { finish(); });
        return;
      }

      const buildStart = 2.9;
      const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
      const cursorCount = isMobile ? 6 : 15;
      const activeCursors = CURSORS.slice(0, cursorCount);

      // Helper to position a cursor at a % of the frame
      const moveCursor = (id: string, xPct: number, yPct: number, at: number, dur = 0.7) => {
        tl.to(`#cursor-${id}`, {
          left: `${xPct}%`,
          top: `${yPct}%`,
          duration: dur,
          ease: 'power2.inOut',
        }, at);
      };

      const showCursor = (id: string, at: number) => {
        tl.to(`#cursor-${id}`, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(1.6)' }, at);
      };

      const clickCursor = (id: string, at: number) => {
        tl.to(`#cursor-${id} .cursor-icon`, { scale: 0.75, duration: 0.08, yoyo: true, repeat: 1, ease: 'power2.in' }, at);
        tl.to(`#cursor-${id} .cursor-click-ring`, { scale: 1.8, opacity: 0, duration: 0.45, ease: 'power2.out' }, at);
        tl.set(`#cursor-${id} .cursor-click-ring`, { scale: 0.4, opacity: 0.8 }, at + 0.46);
      };

      const hideCursor = (id: string, at: number, dur = 0.5) => {
        tl.to(`#cursor-${id}`, { opacity: 0, scale: 0.5, duration: dur, ease: 'power2.in' }, at);
      };

      // STAGE 1: Cursors enter
      activeCursors.forEach((c, i) => {
        showCursor(c.id, buildStart + i * 0.05);
        // move them toward the nav area
        moveCursor(c.id, 15 + (i % 5) * 16, 8 + Math.floor(i / 5) * 3, buildStart + 0.05 + i * 0.05, 0.9);
      });

      // STAGE 2: Build nav bar
      moveCursor(activeCursors[0].id, 12, 10, buildStart + 0.7, 0.6);
      moveCursor(activeCursors[1].id, 50, 10, buildStart + 0.75, 0.6);
      moveCursor(activeCursors[2 % cursorCount].id, 82, 10, buildStart + 0.8, 0.6);
      clickCursor(activeCursors[0].id, buildStart + 1.1);
      clickCursor(activeCursors[1].id, buildStart + 1.2);
      tl.to('.bf-nav', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, buildStart + 1.1);

      // STAGE 3: Hero block appears
      moveCursor(activeCursors[3 % cursorCount].id, 20, 32, buildStart + 1.4, 0.7);
      moveCursor(activeCursors[4 % cursorCount].id, 72, 38, buildStart + 1.45, 0.7);
      clickCursor(activeCursors[3 % cursorCount].id, buildStart + 1.9);
      tl.to('.bf-hero-label', { opacity: 1, y: 0, duration: 0.5 }, buildStart + 1.9);

      // STAGE 4: Type the name
      moveCursor(activeCursors[0].id, 18, 42, buildStart + 2.1, 0.6);
      moveCursor(activeCursors[5 % cursorCount].id, 55, 46, buildStart + 2.15, 0.6);
      clickCursor(activeCursors[0].id, buildStart + 2.5);
      tl.to('.bf-name-line-1', { opacity: 1, y: 0, duration: 0.7, ease: 'power4.out' }, buildStart + 2.5);
      clickCursor(activeCursors[5 % cursorCount].id, buildStart + 2.85);
      tl.to('.bf-name-line-2', { opacity: 1, y: 0, duration: 0.7, ease: 'power4.out' }, buildStart + 2.85);

      // STAGE 5: Tagline
      moveCursor(activeCursors[2 % cursorCount].id, 25, 58, buildStart + 3.2, 0.6);
      clickCursor(activeCursors[2 % cursorCount].id, buildStart + 3.6);
      tl.to('.bf-tagline', { opacity: 1, y: 0, duration: 0.6 }, buildStart + 3.6);
      tl.to('.bf-sub', { opacity: 1, y: 0, duration: 0.5 }, buildStart + 3.8);

      // STAGE 6: Project cards
      moveCursor(activeCursors[6 % cursorCount].id, 22, 76, buildStart + 4.0, 0.6);
      moveCursor(activeCursors[7 % cursorCount].id, 50, 76, buildStart + 4.05, 0.6);
      moveCursor(activeCursors[8 % cursorCount].id, 78, 76, buildStart + 4.1, 0.6);
      clickCursor(activeCursors[6 % cursorCount].id, buildStart + 4.4);
      clickCursor(activeCursors[7 % cursorCount].id, buildStart + 4.55);
      clickCursor(activeCursors[8 % cursorCount].id, buildStart + 4.7);
      tl.to('.bf-project', { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.12, ease: 'power3.out' }, buildStart + 4.4);

      // STAGE 7: Skills
      moveCursor(activeCursors[9 % cursorCount].id, 15, 90, buildStart + 4.8, 0.6);
      moveCursor(activeCursors[10 % cursorCount].id, 38, 90, buildStart + 4.85, 0.6);
      moveCursor(activeCursors[11 % cursorCount].id, 62, 90, buildStart + 4.9, 0.6);
      moveCursor(activeCursors[1].id, 82, 90, buildStart + 4.95, 0.6);
      clickCursor(activeCursors[9 % cursorCount].id, buildStart + 5.2);
      tl.to('.bf-skill', { opacity: 1, scale: 1, duration: 0.35, stagger: 0.06, ease: 'back.out(1.4)' }, buildStart + 5.2);

      // STAGE 8: Contact/footer
      moveCursor(activeCursors[12 % cursorCount].id, 40, 96, buildStart + 5.5, 0.6);
      clickCursor(activeCursors[12 % cursorCount].id, buildStart + 5.8);
      tl.to('.bf-contact', { opacity: 1, y: 0, duration: 0.5 }, buildStart + 5.8);
      tl.to('.bf-footer', { opacity: 1, duration: 0.4 }, buildStart + 6.0);

      // STAGE 9: Gather around the name
      const gatherX = 50;
      const gatherY = 46;
      activeCursors.forEach((c, i) => {
        const angle = (i / activeCursors.length) * Math.PI * 2;
        const radius = isMobile ? 12 : 16;
        const tx = gatherX + Math.cos(angle) * radius;
        const ty = gatherY + Math.sin(angle) * (radius * 0.55);
        moveCursor(c.id, tx, ty, buildStart + 6.4, 0.9);
      });

      // little flourish
      tl.to('.build-frame', { boxShadow: '0 0 0 1px rgba(82,107,255,0.5), 0 0 80px rgba(82,107,255,0.15)', duration: 0.6 }, buildStart + 6.8);

      // STAGE 10: Cursors fade, transition out
      activeCursors.forEach((c, i) => {
        hideCursor(c.id, buildStart + 7.4 + i * 0.03, 0.45);
      });

      tl.to('.build-frame', { scale: 1.02, opacity: 0, duration: 0.8, ease: 'power3.inOut' }, buildStart + 7.8);
      tl.to('.intro-final-tag', { opacity: 1, y: 0, duration: 0.5 }, buildStart + 8.0);
      tl.to('.intro-final-tag', { opacity: 0, y: -10, duration: 0.5 }, buildStart + 8.8);

      // Final curtain
      tl.to(rootRef.current, { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, buildStart + 9.0);
      tl.call(() => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        onComplete();
      }, [], buildStart + 9.9);
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // For reduced motion we still show a nice branded moment, but no swarm.
  const showSwarm = !reduced;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[500] bg-[#08090D] text-white overflow-hidden"
      role="dialog"
      aria-label="Intro animation"
      aria-modal="true"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] rounded-full bg-[#526BFF] opacity-[0.10] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-[#C7FF4D] opacity-[0.06] blur-[120px]" />
        <div className="absolute top-[40%] right-[20%] w-[20vw] h-[20vw] rounded-full bg-[#526BFF] opacity-[0.08] blur-[100px]" />
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* particles */}
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="intro-particle absolute rounded-full bg-white"
            style={{
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* Skip button */}
      <button
        onClick={finish}
        className="intro-skip absolute top-6 right-6 md:top-8 md:right-10 z-[30] font-mono text-[11px] tracking-[0.25em] text-[#9AA0AA] hover:text-white transition-colors duration-300 uppercase flex items-center gap-3 group"
        aria-label="Skip intro"
      >
        <span>Skip intro</span>
        <span className="inline-block w-8 h-px bg-[#9AA0AA] group-hover:bg-white transition-colors duration-300 group-hover:w-10" />
      </button>

      {/* Loading block */}
      <div className="intro-loader-block absolute inset-0 flex flex-col items-center justify-center z-[10] px-6">
        <p className="font-mono text-[10px] md:text-[11px] tracking-[0.45em] text-[#8A9099] uppercase mb-6 intro-sub">
          The Digital Universe
        </p>
        <h1 className="intro-word font-display font-bold text-[clamp(2.2rem,8vw,7rem)] leading-[0.9] tracking-[-0.04em] text-center text-[#F5F6F8]">
          <span className="block">MOHAMAD</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#526BFF] to-[#8ea0ff]">
            SELIYA
          </span>
        </h1>
        <div className="intro-sub mt-10 flex flex-col items-center gap-4">
          <div className="w-[220px] md:w-[320px] h-[2px] bg-[#1a1d26] rounded-full overflow-hidden">
            <div className="intro-progress-fill h-full w-full bg-gradient-to-r from-[#526BFF] via-[#7a8cff] to-[#C7FF4D] rounded-full" />
          </div>
          <p className="font-mono text-[10px] tracking-[0.3em] text-[#6d7280] uppercase">
            Initializing experience
          </p>
        </div>
      </div>

      {/* Build frame (mini website being assembled) */}
      <div className="absolute inset-0 flex items-center justify-center p-4 md:p-10 z-[5]">
        <div
          className="build-frame relative w-full max-w-[1120px] aspect-[16/10] md:aspect-[16/9] rounded-lg border border-[#1e2230] bg-[#0b0d13]/90 overflow-hidden"
          style={{ boxShadow: '0 0 0 1px rgba(82,107,255,0.15), 0 30px 120px rgba(0,0,0,0.6)' }}
        >
          {/* Browser chrome */}
          <div className="absolute top-0 left-0 w-full h-8 md:h-10 bg-[#11131a] border-b border-[#1e2230] flex items-center px-4 gap-2 z-[2]">
            <span className="w-2 h-2 rounded-full bg-[#ff5f6d]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd5e]" />
            <span className="w-2 h-2 rounded-full bg-[#4cd964]" />
            <span className="ml-4 font-mono text-[9px] md:text-[10px] text-[#5a5f6a] tracking-[0.1em]">
              mohamadseliya.com
            </span>
          </div>

          {/* Mini site content */}
          <div className="absolute inset-0 pt-8 md:pt-10 px-4 md:px-10 pb-4 md:pb-6 flex flex-col">
            {/* nav */}
            <div className="bf-nav flex items-center justify-between py-2 md:py-4 border-b border-[#1a1e2a]">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-[#526BFF] flex items-center justify-center text-[7px] md:text-[8px] text-[#526BFF] font-bold">MS</span>
                <span className="font-display text-[10px] md:text-[13px] font-semibold text-[#f0f1f3]">mohamad<span className="text-[#526BFF]">.</span></span>
              </div>
              <div className="hidden sm:flex items-center gap-4 md:gap-6 font-mono text-[7px] md:text-[9px] tracking-[0.15em] text-[#7a808a] uppercase">
                <span>About</span><span>Skills</span><span>Projects</span><span>Contact</span>
              </div>
              <div className="w-14 md:w-20 h-5 md:h-7 rounded-full bg-[#f0f1f3]" />
            </div>

            {/* hero area */}
            <div className="flex-1 flex flex-col justify-center py-2 md:py-4 relative min-h-0">
              <p className="bf-hero-label font-mono text-[7px] md:text-[10px] tracking-[0.35em] text-[#526BFF] uppercase mb-2 md:mb-4">
                Creative Technologist
              </p>
              <div className="overflow-hidden">
                <p className="bf-name-line bf-name-line-1 font-display font-bold text-[clamp(1.6rem,5.5vw,5.2rem)] leading-[0.88] tracking-[-0.04em] text-[#F5F6F8]">
                  MOHAMAD
                </p>
              </div>
              <div className="overflow-hidden">
                <p className="bf-name-line bf-name-line-2 font-display font-bold text-[clamp(1.6rem,5.5vw,5.2rem)] leading-[0.88] tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-r from-[#526BFF] to-[#9aa8ff]">
                  SELIYA.
                </p>
              </div>
              <p className="bf-tagline font-display text-[clamp(0.55rem,1.6vw,1.35rem)] tracking-[0.02em] text-[#D8DBE2] mt-3 md:mt-5 max-w-[70%]">
                ENGINEERING IDEAS INTO EXPERIENCES.
              </p>
              <p className="bf-sub font-mono text-[7px] md:text-[11px] tracking-[0.25em] text-[#7a808a] mt-2 md:mt-3 uppercase">
                CSE | Data Science
              </p>

              {/* decorative orb on the right */}
              <div className="absolute right-[4%] top-1/2 -translate-y-1/2 w-[18%] aspect-square rounded-full bg-gradient-to-br from-[#6e82ff] via-[#3a4fd6] to-[#1a1f3a] opacity-70 blur-[1px] hidden sm:block"
                   style={{ boxShadow: '0 0 60px rgba(82,107,255,0.35), inset -10px -10px 30px rgba(0,0,0,0.5), inset 10px 10px 20px rgba(150,170,255,0.25)' }} />
            </div>

            {/* project cards row */}
            <div className="grid grid-cols-3 gap-2 md:gap-4 mt-auto">
              <div className="bf-project bg-[#141722] border border-[#23283a] rounded-md p-2 md:p-3">
                <p className="font-mono text-[6px] md:text-[8px] text-[#526BFF] mb-1">01</p>
                <p className="font-display text-[8px] md:text-[13px] text-[#eef0f4] font-medium">To-Do App</p>
              </div>
              <div className="bf-project bg-[#141722] border border-[#23283a] rounded-md p-2 md:p-3">
                <p className="font-mono text-[6px] md:text-[8px] text-[#C7FF4D] mb-1">02</p>
                <p className="font-display text-[8px] md:text-[13px] text-[#eef0f4] font-medium">Pizza Website</p>
              </div>
              <div className="bf-project bg-[#141722] border border-[#23283a] rounded-md p-2 md:p-3">
                <p className="font-mono text-[6px] md:text-[8px] text-[#8ea0ff] mb-1">03</p>
                <p className="font-display text-[8px] md:text-[13px] text-[#eef0f4] font-medium">AI / Data Science</p>
              </div>
            </div>

            {/* skills row */}
            <div className="flex flex-wrap gap-1.5 md:gap-2 mt-2 md:mt-3">
              {['C', 'HTML', 'CSS', 'JavaScript', 'AI', 'Git'].map((s) => (
                <span key={s} className="bf-skill font-mono text-[6px] md:text-[8px] tracking-[0.1em] text-[#9aa0aa] border border-[#2a2f3f] rounded-full px-2 py-0.5 md:px-2.5 md:py-1">
                  {s}
                </span>
              ))}
            </div>

            {/* contact/footer mini */}
            <div className="bf-contact mt-2 md:mt-3 pt-2 border-t border-[#1a1e2a] flex items-center justify-between">
              <span className="font-display text-[8px] md:text-[12px] text-[#d8dbe2]">Let's build something.</span>
              <span className="bf-footer font-mono text-[6px] md:text-[8px] text-[#6d7280]">{personal.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Final tag that appears near end */}
      <div className="intro-final-tag absolute bottom-10 md:bottom-14 left-1/2 -translate-x-1/2 z-[20] text-center pointer-events-none">
        <p className="font-mono text-[10px] md:text-[11px] tracking-[0.4em] text-[#8A9099] uppercase">
          Welcome to the universe
        </p>
      </div>

      {/* Cursors */}
      {showSwarm && CURSORS.map((c, i) => {
        const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches);
        if (isMobile && i >= 6) return null;
        return (
          <div
            key={c.id}
            id={`cursor-${c.id}`}
            className="swarm-cursor absolute z-[40] pointer-events-none"
            style={{ left: `${c.x}%`, top: `${c.y}%`, opacity: 0 }}
          >
            <div className="cursor-click-ring absolute top-0 left-0 w-5 h-5 -translate-x-1 -translate-y-1 rounded-full border"
                 style={{ borderColor: c.color, opacity: 0.8, transform: 'scale(0.4)' }} />
            <svg className="cursor-icon block" width="22" height="28" viewBox="0 0 22 28" fill="none" style={{ filter: `drop-shadow(0 2px 6px ${c.color}88)` }}>
              <path d="M1 1L1 21L6.2 15.8L10.5 25.5L14 24L9.5 14.2L17 14.2L1 1Z" fill={c.color} stroke="rgba(0,0,0,0.55)" strokeWidth="1" strokeLinejoin="round"/>
            </svg>
            <div
              className="ml-4 -mt-1 px-2 py-0.5 rounded-sm font-mono text-[8px] md:text-[9px] tracking-[0.06em] whitespace-nowrap border"
              style={{
                color: c.color,
                borderColor: `${c.color}55`,
                backgroundColor: 'rgba(8,9,13,0.85)',
                boxShadow: `0 0 12px ${c.color}22`,
              }}
            >
              {c.name}
            </div>
          </div>
        );
      })}

      {/* Mobile simplified note: on mobile we show fewer cursors (handled above) */}
    </div>
  );
}
