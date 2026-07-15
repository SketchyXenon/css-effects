'use client';

import { useRef, useCallback, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

// ═══ BUTTON DEMOS ═══

export function BtnRipple() {
  const btnRef = useRef<HTMLButtonElement>(null);
  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.className = 'ripple-circle';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.marginLeft = `-${size / 2}px`;
    ripple.style.marginTop = `-${size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }, []);
  return (
    <button ref={btnRef} onClick={handleClick} className="relative overflow-hidden px-8 py-3 border-2 border-amber-500 bg-transparent text-amber-500 font-bold cursor-pointer rounded-lg">
      Click Me
    </button>
  );
}

export function BtnBorderTrace() {
  return (
    <button className="group relative px-8 py-3 border-2 border-green-500/30 bg-transparent text-green-500 font-bold overflow-hidden cursor-pointer rounded-lg">
      <span className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-400 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      <span className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent via-green-400 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-700 delay-150" />
      <span className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-400 to-transparent translate-x-full group-hover:-translate-x-full transition-transform duration-700 delay-300" />
      <span className="absolute bottom-0 left-0 w-[2px] h-full bg-gradient-to-b from-transparent via-green-400 to-transparent translate-y-full group-hover:-translate-y-full transition-transform duration-700 delay-[450ms]" />
      Hover Me
    </button>
  );
}

export function BtnFillSlide() {
  return (
    <button className="relative px-8 py-3 border-2 border-amber-500 bg-transparent text-amber-500 font-bold overflow-hidden cursor-pointer rounded-lg z-[1] transition-colors duration-300 hover:text-black group">
      <span className="absolute top-0 left-0 w-0 h-full bg-amber-500 z-[-1] transition-all duration-400 group-hover:w-full" />
      Hover Me
    </button>
  );
}

export function BtnShine() {
  return (
    <button className="group relative px-8 py-3 border-2 border-green-400 bg-green-400/10 text-green-400 font-bold overflow-hidden cursor-pointer rounded-lg">
      <span className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-[shine-sweep_0.6s_ease_forwards]" />
      Hover Me
    </button>
  );
}

export function BtnPulse() {
  return (
    <button className="px-8 py-3 border-2 border-amber-500 bg-amber-500/15 text-amber-500 font-bold cursor-pointer rounded-lg animate-[btn-pulse-glow_2s_ease-in-out_infinite]">
      Pulsing
    </button>
  );
}

// ═══ CARD DEMOS ═══

export function CardSpotlight() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--y', `${e.clientY - rect.top}px`);
  }, []);
  return (
    <div ref={cardRef} onMouseMove={handleMouseMove} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="group relative bg-[rgba(20,20,20,0.9)] rounded-2xl p-6 w-44 sm:w-56 h-28 sm:h-36 overflow-hidden cursor-pointer border border-amber-500/10"
      style={{ '--x': '50%', '--y': '50%' } as React.CSSProperties}>
      <div className="absolute w-28 h-28 sm:w-40 sm:h-40 rounded-full pointer-events-none transition-opacity duration-300"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.35) 0%, transparent 70%)', left: 'var(--x)', top: 'var(--y)', transform: 'translate(-50%, -50%)', opacity: hovered ? 1 : 0 }} />
      <div className="relative z-10">
        <div className="text-amber-400 font-bold text-xs sm:text-sm mb-1">Spotlight Card</div>
        <div className="text-white/40 text-[10px] sm:text-xs">Move your mouse around</div>
      </div>
    </div>
  );
}

export function CardGlassmorphism() {
  return (
    <div className="relative w-44 sm:w-56 h-28 sm:h-36 rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #f59e0b, #22c55e, #06b6d4)' }}>
      <div className="absolute inset-0 rounded-2xl p-4 sm:p-6 border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.25)]" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
        <div className="text-white font-bold text-xs sm:text-sm mb-1">Glass Card</div>
        <div className="text-white/60 text-[10px] sm:text-xs">Frosted glass effect with blur</div>
      </div>
    </div>
  );
}

export function CardHoverLift() {
  return (
    <div className="bg-[#141414] border border-amber-500/12 rounded-2xl p-4 sm:p-6 w-44 sm:w-56 h-28 sm:h-36 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(245,158,11,0.12)] cursor-pointer">
      <div className="text-amber-400 font-bold text-xs sm:text-sm mb-1">Hover Lift</div>
      <div className="text-white/40 text-[10px] sm:text-xs">Floats up with glow shadow</div>
    </div>
  );
}

export function CardFlip() {
  return (
    <div className="w-44 sm:w-56 h-28 sm:h-36 [perspective:1000px] cursor-pointer">
      <div className="relative w-full h-full transition-transform duration-600 [transform-style:preserve-3d] hover:[transform:rotateY(180deg)]">
        <div className="absolute w-full h-full [backface-visibility:hidden] rounded-2xl flex items-center justify-center font-bold text-black bg-gradient-to-br from-amber-500 to-amber-600">Front</div>
        <div className="absolute w-full h-full [backface-visibility:hidden] rounded-2xl flex items-center justify-center font-bold text-black bg-gradient-to-br from-green-400 to-green-600 [transform:rotateY(180deg)]">Back</div>
      </div>
    </div>
  );
}

// ═══ BACKGROUND DEMOS (FIXED: explicit height instead of h-full) ═══

export function BgAurora() {
  return (
    <div className="relative w-full h-[150px] sm:h-[200px] overflow-hidden bg-[#0a0a0a] rounded-xl">
      <div className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%] [filter:blur(80px)] opacity-50 bg-[radial-gradient(circle,#f59e0b,transparent_60%)] animate-[aurora-1_12s_ease-in-out_infinite]" />
      <div className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%] [filter:blur(80px)] opacity-50 bg-[radial-gradient(circle,#4ade80,transparent_60%)] animate-[aurora-2_15s_ease-in-out_infinite]" />
      <div className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%] [filter:blur(80px)] opacity-50 bg-[radial-gradient(circle,#22c55e,transparent_60%)] animate-[aurora-3_18s_ease-in-out_infinite]" />
    </div>
  );
}

export function BgFloatingOrbs() {
  return (
    <div className="relative w-full h-[150px] sm:h-[200px] overflow-hidden bg-[#0a0a0a] rounded-xl">
      <div className="absolute w-24 h-24 rounded-full [filter:blur(40px)] bg-[radial-gradient(circle,#f59e0b,transparent)] top-[10%] left-[15%] animate-[float-orb-1_8s_ease-in-out_infinite]" />
      <div className="absolute w-20 h-20 rounded-full [filter:blur(40px)] bg-[radial-gradient(circle,#4ade80,transparent)] top-[50%] right-[15%] animate-[float-orb-2_10s_ease-in-out_infinite]" />
      <div className="absolute w-22 h-22 rounded-full [filter:blur(40px)] bg-[radial-gradient(circle,#d97706,transparent)] bottom-[10%] left-[40%] animate-[float-orb-3_12s_ease-in-out_infinite]" />
    </div>
  );
}

export function BgGradientMesh() {
  return (
    <div className="relative w-full h-[150px] sm:h-[200px] overflow-hidden bg-[#0a0a0a] rounded-xl">
      <div className="absolute w-[120%] h-[120%] top-[-10%] left-[-10%] [filter:blur(60px)] opacity-60 [mix-blend-mode:screen] bg-[radial-gradient(at_30%_30%,#f59e0b_0%,transparent_50%)] animate-[mesh-move-1_10s_ease-in-out_infinite]" />
      <div className="absolute w-[120%] h-[120%] top-[-10%] left-[-10%] [filter:blur(60px)] opacity-60 [mix-blend-mode:screen] bg-[radial-gradient(at_70%_70%,#22c55e_0%,transparent_50%)] animate-[mesh-move-2_13s_ease-in-out_infinite]" />
    </div>
  );
}

export function BgParticles() {
  return (
    <div className="relative w-full h-[150px] sm:h-[200px] overflow-hidden bg-[#0a0a0a] rounded-xl">
      {[15, 30, 50, 65, 80].map((left, i) => (
        <div key={i} className="absolute rounded-full animate-[particle-rise_linear_infinite]"
          style={{ left: `${left}%`, animationDuration: `${5 + i * 1.2}s`, animationDelay: `${i * 0.6}s`, width: i % 2 === 0 ? '4px' : '3px', height: i % 2 === 0 ? '4px' : '3px', background: i % 2 === 0 ? '#f59e0b' : '#4ade80' }} />
      ))}
    </div>
  );
}

export function BgRain() {
  return (
    <div className="relative w-full h-[150px] sm:h-[200px] overflow-hidden bg-[#0a0a0a] rounded-xl">
      {[10, 30, 50, 70, 90].map((left, i) => (
        <div key={i} className="absolute w-[2px] bg-gradient-to-b from-transparent to-green-400 animate-[rain-fall_linear_infinite]"
          style={{ left: `${left}%`, height: `${20 + i * 5}px`, animationDuration: `${1 + i * 0.15}s`, animationDelay: `${i * 0.3}s` }} />
      ))}
    </div>
  );
}

// ═══ LOADING DEMOS ═══

export function LoaderPulseRing() {
  return (
    <div className="relative w-16 h-16">
      <span className="absolute inset-0 border-3 border-amber-500 rounded-full animate-[pulse-ring-expand_1.5s_ease-out_infinite]" />
      <span className="absolute inset-0 border-3 border-amber-500 rounded-full animate-[pulse-ring-expand_1.5s_ease-out_infinite_0.5s]" />
      <span className="absolute inset-0 border-3 border-amber-500 rounded-full animate-[pulse-ring-expand_1.5s_ease-out_infinite_1s]" />
    </div>
  );
}

export function LoaderMorphing() {
  return <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-green-500 animate-[morph-shape_4s_ease-in-out_infinite]" />;
}

export function LoaderWaveDots() {
  return (
    <div className="flex gap-2 items-center">
      {[0, 0.15, 0.3, 0.45, 0.6].map((delay, i) => (
        <span key={i} className="w-3 h-3 bg-green-400 rounded-full animate-[wave-dot_1.2s_ease-in-out_infinite]" style={{ animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}

export function LoaderOrbital() {
  return (
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 rounded-full animate-[orbital-spin_2s_linear_infinite]">
        <div className="absolute w-2 h-2 bg-amber-500 rounded-full top-0 left-1/2 -translate-x-1/2" />
      </div>
      <div className="absolute inset-3 rounded-full animate-[orbital-spin-reverse_1.5s_linear_infinite]">
        <div className="absolute w-1.5 h-1.5 bg-green-400 rounded-full top-0 left-1/2 -translate-x-1/2" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center"><div className="w-2 h-2 bg-white/20 rounded-full" /></div>
    </div>
  );
}

export function LoaderDNA() {
  return (
    <div className="flex gap-1.5 items-center [perspective:200px]">
      {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((delay, i) => (
        <span key={i} className={`w-1.5 h-5 rounded-full animate-[dna-rotate_1.5s_ease-in-out_infinite] ${i % 2 === 0 ? 'bg-amber-500' : 'bg-green-400'}`} style={{ animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}

export function LoaderBars() {
  return (
    <div className="flex gap-1 items-end h-10">
      {[0, 0.1, 0.2, 0.3, 0.4].map((delay, i) => (
        <span key={i} className="w-1.5 bg-amber-500 rounded-sm animate-[bars-wave_1s_ease-in-out_infinite] [transform-origin:bottom]" style={{ animationDelay: `${delay}s`, height: '40px' }} />
      ))}
    </div>
  );
}

export function LoaderBouncingDot() {
  return <div className="w-4 h-4 bg-green-400 rounded-full animate-[dot-bounce_1.4s_ease-in-out_infinite_both]" />;
}

// ═══ HOVER DEMOS ═══

export function HoverUnderlineSlide() {
  return (
    <span className="relative inline-block text-lg font-bold text-amber-500 cursor-pointer group">
      Hover over me
      <span className="absolute bottom-[-4px] left-0 w-full h-[3px] bg-gradient-to-r from-amber-500 to-green-500 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
    </span>
  );
}

export function HoverScaleGlow() {
  return <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 transition-all duration-300 cursor-pointer hover:scale-[1.15] hover:shadow-[0_0_20px_rgba(245,158,11,0.5),0_0_40px_rgba(245,158,11,0.2)]" />;
}

export function HoverShadowExpand() {
  return <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 cursor-pointer animate-[shadow-pulse_1.5s_infinite]" />;
}

export function HoverTextReveal() {
  return (
    <span className="relative inline-block text-2xl font-black text-amber-500/25 cursor-pointer overflow-hidden group" data-text="Reveal">
      Reveal
      <span className="absolute top-0 left-0 w-full h-full text-amber-500 [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)] transition-[clip-path] duration-400">Reveal</span>
    </span>
  );
}

export function HoverIconWiggle() {
  return <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 cursor-pointer transition-transform hover:animate-[icon-wiggle_0.5s_ease-in-out]" />;
}

// ═══ LAYOUT DEMOS ═══

export function LayoutStagger() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-2" key={key}>
        {[0.1, 0.2, 0.3, 0.4].map((delay, i) => (
          <div key={i} className="w-10 h-10 rounded-lg bg-amber-500/80 opacity-0 animate-[stagger-in_0.5s_ease_forwards]" style={{ animationDelay: `${delay}s` }} />
        ))}
      </div>
      <button onClick={() => setKey(k => k + 1)} className="text-xs text-white/30 hover:text-amber-400 transition-colors cursor-pointer bg-transparent border-none mt-1">
        Replay
      </button>
    </div>
  );
}

export function LayoutExpand() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="w-52 text-left">
      <div className="bg-[#141414] border border-amber-500/15 rounded-lg overflow-hidden">
        <button onClick={() => setExpanded(!expanded)} className="w-full px-3 py-2 text-amber-400 font-bold text-xs cursor-pointer flex items-center justify-between bg-transparent border-none text-left">
          {expanded ? 'Click to collapse' : 'Click to expand'}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
        </button>
        <div className={`expand-container ${expanded ? 'expanded' : ''}`}>
          <div className="expand-inner">
            <div className="px-3 pb-2 text-white/50 text-xs">Content smoothly revealed with CSS grid transition. Click again to collapse.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LayoutMasonryHover() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="flex gap-1.5 w-48 flex-wrap">
      {[8, 12, 6, 10, 6, 8].map((h, i) => (
        <div key={i}
          className="rounded-lg bg-[#141414] border border-amber-500/10 transition-all duration-300 cursor-pointer min-w-[30%]"
          style={{
            height: `${h * 4}px`,
            flex: hovered === i ? '2 1 30%' : '1 1 30%',
            background: hovered === i ? '#1a1a1a' : '#141414',
            borderColor: hovered === i ? 'rgba(245,158,11,0.25)' : 'rgba(245,158,11,0.1)',
          }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        />
      ))}
    </div>
  );
}
