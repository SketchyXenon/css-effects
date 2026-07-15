'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Type, MousePointerClick, SquareStack, Palette, Loader2, Hand,
  Sparkles, ArrowDown, Zap, Layers, Search, X, LayoutGrid,
  ExternalLink, Code2, Terminal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { EffectCard } from '@/components/effect-card';
import { categories, effects } from '@/lib/effects-data';
import {
  BtnRipple, BtnBorderTrace, BtnFillSlide, BtnShine, BtnPulse,
  CardSpotlight, CardGlassmorphism, CardHoverLift, CardFlip,
  BgAurora, BgFloatingOrbs, BgGradientMesh, BgParticles, BgRain,
  LoaderPulseRing, LoaderMorphing, LoaderWaveDots, LoaderOrbital, LoaderDNA, LoaderBars, LoaderBouncingDot,
  HoverUnderlineSlide, HoverScaleGlow, HoverShadowExpand, HoverTextReveal, HoverIconWiggle,
  LayoutStagger, LayoutExpand, LayoutMasonryHover,
} from '@/components/effect-demos';

const categoryIcons: Record<string, React.ReactNode> = {
  text: <Type className="h-4 w-4" />,
  button: <MousePointerClick className="h-4 w-4" />,
  card: <SquareStack className="h-4 w-4" />,
  background: <Palette className="h-4 w-4" />,
  loading: <Loader2 className="h-4 w-4" />,
  hover: <Hand className="h-4 w-4" />,
  layout: <LayoutGrid className="h-4 w-4" />,
};

const effectDemoMap: Record<string, React.ReactNode> = {
  'glitch-text': <GlitchTextDemo />,
  'neon-glow': <NeonGlowDemo />,
  'gradient-wave': <GradientWaveDemo />,
  'typewriter': <TypewriterDemo />,
  'text-3d': <Text3DDemo />,
  'text-shimmer': <TextShimmerDemo />,
  'text-bounce-in': <TextBounceInDemo />,
  'text-blur-in': <TextBlurInDemo />,
  'btn-ripple': <BtnRipple />,
  'btn-border-trace': <BtnBorderTrace />,
  'btn-fill-slide': <BtnFillSlide />,
  'btn-shine': <BtnShine />,
  'btn-pulse': <BtnPulse />,
  'card-spotlight': <CardSpotlight />,
  'card-glassmorphism': <CardGlassmorphism />,
  'card-hover-lift': <CardHoverLift />,
  'card-flip': <CardFlip />,
  'bg-aurora': <BgAurora />,
  'bg-floating-orbs': <BgFloatingOrbs />,
  'bg-gradient-mesh': <BgGradientMesh />,
  'bg-particles': <BgParticles />,
  'bg-rain': <BgRain />,
  'loader-pulse-ring': <LoaderPulseRing />,
  'loader-morphing': <LoaderMorphing />,
  'loader-wave-dots': <LoaderWaveDots />,
  'loader-orbital': <LoaderOrbital />,
  'loader-dna': <LoaderDNA />,
  'loader-bars': <LoaderBars />,
  'loader-bouncing-dot': <LoaderBouncingDot />,
  'hover-underline-slide': <HoverUnderlineSlide />,
  'hover-scale-glow': <HoverScaleGlow />,
  'hover-shadow-expand': <HoverShadowExpand />,
  'hover-text-reveal': <HoverTextReveal />,
  'hover-icon-wiggle': <HoverIconWiggle />,
  'layout-stagger': <LayoutStagger />,
  'layout-expand': <LayoutExpand />,
  'layout-masonry-hover': <LayoutMasonryHover />,
};

// ═══ TEXT DEMO COMPONENTS ═══

function GlitchTextDemo() {
  return (
    <div className="relative text-2xl sm:text-3xl md:text-4xl font-black text-white font-sans" data-text="GLITCH">
      GLITCH
      <span className="absolute top-0 left-0 text-amber-500 animate-[glitch-shift_3s_infinite_linear]" style={{ clipPath: 'inset(0 0 90% 0)' }}>GLITCH</span>
      <span className="absolute top-0 left-0 text-green-400 animate-[glitch-shift-2_3s_infinite_linear]" style={{ clipPath: 'inset(90% 0 0 0)' }}>GLITCH</span>
    </div>
  );
}

function NeonGlowDemo() {
  return (
    <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white font-sans animate-[neon-flicker_1.5s_infinite_alternate]">
      NEON
    </span>
  );
}

function GradientWaveDemo() {
  return (
    <span
      className="text-2xl sm:text-3xl md:text-4xl font-black font-sans bg-[linear-gradient(90deg,#f59e0b,#4ade80,#22c55e,#fbbf24,#d97706,#f59e0b)] bg-[length:300%_100%] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] animate-[gradient-wave_4s_ease_infinite]"
    >
      GRADIENT
    </span>
  );
}

function TypewriterDemo() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2">
      <div key={key} className="text-base sm:text-lg md:text-xl font-bold font-mono text-green-400 overflow-hidden whitespace-nowrap border-r-3 border-current w-0 animate-[typewriter-type_2s_steps(12)_forwards,typewriter-cursor_0.75s_step-end_infinite]">
        Hello, World!
      </div>
      <button onClick={() => setKey(k => k + 1)} className="text-xs text-white/30 hover:text-amber-400 transition-colors cursor-pointer bg-transparent border-none mt-1">
        Replay
      </button>
    </div>
  );
}

function Text3DDemo() {
  return (
    <span
      className="text-2xl sm:text-3xl md:text-4xl font-black text-white font-sans animate-[text-3d-float_6s_ease-in-out_infinite]"
      style={{
        textShadow: '1px 1px 0 #d97706, 2px 2px 0 #b45309, 3px 3px 0 #92400e, 4px 4px 0 #78350f, 5px 5px 0 #451a03, 6px 6px 10px rgba(0,0,0,0.4)',
      }}
    >
      3D TEXT
    </span>
  );
}

function TextShimmerDemo() {
  return (
    <span
      className="text-2xl sm:text-3xl md:text-4xl font-black font-sans bg-[linear-gradient(110deg,#1a1a1a_35%,#fbbf24_45%,#fde68a_50%,#fbbf24_55%,#1a1a1a_65%)] bg-[length:250%_100%] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] animate-[text-shimmer_3s_ease-in-out_infinite]"
    >
      SHIMMER
    </span>
  );
}

function TextBounceInDemo() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2">
      <span key={key} className="text-2xl sm:text-3xl md:text-4xl font-black text-amber-400 font-sans opacity-0 animate-[text-bounce-in_0.8s_cubic-bezier(0.68,-0.55,0.265,1.55)_both]">
        BOUNCE
      </span>
      <button onClick={() => setKey(k => k + 1)} className="text-xs text-white/30 hover:text-amber-400 transition-colors cursor-pointer bg-transparent border-none mt-1">
        Replay
      </button>
    </div>
  );
}

function TextBlurInDemo() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2">
      <span key={key} className="text-2xl sm:text-3xl md:text-4xl font-black text-green-400 font-sans opacity-0 animate-[text-blur-in_1s_ease-out_both]">
        BLUR IN
      </span>
      <button onClick={() => setKey(k => k + 1)} className="text-xs text-white/30 hover:text-amber-400 transition-colors cursor-pointer bg-transparent border-none mt-1">
        Replay
      </button>
    </div>
  );
}

// ═══ EXTERNAL SEARCH ═══

interface SearchResult {
  title: string;
  url: string;
  description: string;
  source: string;
}

function ExternalSearchPanel() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = useCallback(async () => {
    if (!query.trim() || query.trim().length < 2) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/effects/search?q=${encodeURIComponent(query.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setResults(data.results || []);
      } else {
        setResults([]);
      }
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="rounded-2xl border border-amber-500/15 bg-[#0a0a0a] overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-amber-500/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/10 text-amber-500">
            <Terminal className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-amber-400 font-sans">Find More Effects</h2>
            <p className="text-xs sm:text-sm text-white/40">Search the web for CSS inspiration</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Input
            aria-label="Search CSS effects on the web"
            placeholder="Search CSS effects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-amber-500/50 font-mono text-sm"
          />
          <Button
            onClick={handleSearch}
            disabled={loading || query.trim().length < 2}
            className="bg-amber-500 hover:bg-amber-600 text-black font-bold shrink-0"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {searched && (
        <div className="max-h-64 sm:max-h-72 overflow-y-auto custom-scrollbar">
          {results.length === 0 && !loading && (
            <div className="p-4 sm:p-6 text-center text-white/30 text-sm">No results found</div>
          )}
          {results.map((result, i) => (
            <a
              key={i}
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 sm:px-6 py-3 sm:py-4 border-b border-white/5 hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-semibold text-amber-400 group-hover:text-amber-300 truncate">
                    {result.title}
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/40 mt-1 line-clamp-2">{result.description}</div>
                  <div className="text-[11px] sm:text-xs text-green-500/60 mt-1 font-mono">{result.source}</div>
                </div>
                <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-white/20 shrink-0 mt-1 group-hover:text-amber-400" />
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══ HERO SECTION ═══

function HeroSection() {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%] [filter:blur(100px)] opacity-30 bg-[radial-gradient(circle,#f59e0b,transparent_60%)] animate-[aurora-1_12s_ease-in-out_infinite]" />
        <div className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%] [filter:blur(100px)] opacity-20 bg-[radial-gradient(circle,#22c55e,transparent_60%)] animate-[aurora-2_15s_ease-in-out_infinite]" />
        <div className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%] [filter:blur(100px)] opacity-15 bg-[radial-gradient(circle,#d97706,transparent_60%)] animate-[aurora-3_18s_ease-in-out_infinite]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(245,158,11,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.15) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-[15%] left-[8%] w-2 h-2 bg-amber-500 rounded-full animate-[float-orb-1_6s_ease-in-out_infinite] opacity-50" />
        <div className="absolute top-[30%] right-[12%] w-3 h-3 bg-green-400 rounded-full animate-[float-orb-2_8s_ease-in-out_infinite] opacity-30" />
        <div className="absolute bottom-[25%] left-[20%] w-2 h-2 bg-amber-400 rounded-full animate-[float-orb-3_7s_ease-in-out_infinite] opacity-40" />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge variant="outline" className="mb-4 sm:mb-6 border-amber-500/30 text-amber-400 bg-amber-500/5 px-3 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm font-mono">
            <Code2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1.5" />
            css-effects.dev
          </Badge>
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-4 sm:mb-6 leading-[1.1] tracking-tight font-sans"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Production-Ready
          <br />
          <span className="bg-[linear-gradient(90deg,#f59e0b,#fbbf24,#4ade80,#22c55e)] bg-[length:200%_100%] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] animate-[gradient-wave_5s_ease_infinite]">
            CSS Effects
          </span>
        </motion.h1>

        <motion.p
          className="text-sm sm:text-base md:text-lg lg:text-xl text-white/50 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed font-sans"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A curated library of <span className="text-amber-400 font-semibold">{effects.length} CSS effects</span> with
          live interactive demos and ready-to-use code.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-6 sm:px-8 gap-2 shadow-[0_0_30px_rgba(245,158,11,0.25)] font-sans"
            onClick={() => document.getElementById('effects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Zap className="h-4 w-4 sm:h-5 sm:w-5" /> Browse Effects
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/15 text-white/70 hover:bg-white/5 font-bold px-6 sm:px-8 gap-2 font-sans"
            onClick={() => document.getElementById('external')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <ExternalLink className="h-4 w-4" /> Web Search
          </Button>
        </motion.div>

        {/* Clean feature badges - NO security terms */}
        <motion.div
          className="flex flex-wrap gap-2 sm:gap-3 justify-center mt-8 sm:mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-white/30 bg-white/5 rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono">
            <Code2 className="h-3 w-3 text-amber-500/60" /> {effects.length} Effects
          </div>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-white/30 bg-white/5 rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono">
            <Layers className="h-3 w-3 text-green-500/60" /> {categories.length} Categories
          </div>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-white/30 bg-white/5 rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono">
            <Sparkles className="h-3 w-3 text-amber-500/60" /> Zero Dependencies
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500/30" />
      </motion.div>
    </section>
  );
}

// ═══ CATEGORY NAV ═══

function CategoryNav({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}) {
  const navRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      const rect = navRef.current.getBoundingClientRect();
      setIsSticky(rect.top <= 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={navRef} className="sticky top-0 z-40 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
      <div className={`transition-all duration-300 ${isSticky ? 'bg-[#0a0a0a]/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-amber-500/10' : ''} py-2.5 sm:py-3`}>
        <div className="max-w-7xl mx-auto space-y-2 sm:space-y-3">
          <div className="relative max-w-sm sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/30" />
            <Input
              aria-label="Filter effects"
              placeholder="Search effects..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-8 sm:pl-9 pr-8 sm:pr-9 h-8 sm:h-9 bg-white/5 border-white/10 text-white text-sm placeholder:text-white/25 focus:border-amber-500/40 focus:ring-amber-500/20 font-mono"
            />
            {searchQuery && (
              <button
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
              >
                <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            )}
          </div>
          <div className="flex gap-1.5 sm:gap-2 overflow-x-auto custom-scrollbar pb-1 -mx-1 px-1">
            <Button
              size="sm"
              variant={activeCategory === 'all' ? 'default' : 'ghost'}
              onClick={() => onCategoryChange('all')}
              className={`shrink-0 gap-1 sm:gap-1.5 rounded-full px-3 sm:px-4 h-7 sm:h-8 text-xs ${activeCategory === 'all' ? 'bg-amber-500 hover:bg-amber-600 text-black' : 'text-white/50 hover:text-white/80 hover:bg-white/5'}`}
            >
              <Layers className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> All
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat.id}
                size="sm"
                variant={activeCategory === cat.id ? 'default' : 'ghost'}
                onClick={() => onCategoryChange(cat.id)}
                className={`shrink-0 gap-1 sm:gap-1.5 rounded-full px-3 sm:px-4 h-7 sm:h-8 text-xs ${activeCategory === cat.id ? 'bg-amber-500 hover:bg-amber-600 text-black' : 'text-white/50 hover:text-white/80 hover:bg-white/5'}`}
              >
                {categoryIcons[cat.id]}
                <span className="hidden sm:inline">{cat.name}</span>
                <span className="sm:hidden">{cat.name.replace(' Effects', '').replace('s', '')}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══ ANIMATION VARIANTS ═══

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

// ═══ MAIN PAGE ═══

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEffects = useMemo(() => {
    let result = effects;
    if (activeCategory !== 'all') {
      result = result.filter((e) => e.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] overflow-x-hidden">
      <HeroSection />

      <main id="effects" className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 pb-12 sm:pb-16">
        <CategoryNav
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* No results */}
        {filteredEffects.length === 0 && (
          <div className="text-center py-16 sm:py-20 text-white/30">
            <Search className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-4 opacity-30" />
            <p className="text-base sm:text-lg font-semibold font-sans">No effects found</p>
            <p className="text-xs sm:text-sm mt-1 font-mono">Try a different search term or category</p>
          </div>
        )}

        {/* Category sections */}
        {categories
          .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
          .map((cat) => {
            const catEffects = filteredEffects.filter((e) => e.category === cat.id);
            if (catEffects.length === 0) return null;

            return (
              <motion.section
                key={`${cat.id}-${activeCategory}`}
                className="mt-8 sm:mt-10 md:mt-12 mb-6 sm:mb-8"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-amber-500/10 text-amber-500">
                    {categoryIcons[cat.id]}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-black text-white font-sans">{cat.name}</h2>
                    <p className="text-xs sm:text-sm text-white/35 truncate">{cat.description}</p>
                  </div>
                  <Badge variant="secondary" className="ml-1 sm:ml-2 bg-white/5 text-white/50 border-0 text-[10px] sm:text-xs shrink-0">{catEffects.length}</Badge>
                </div>

                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-5"
                  variants={containerVariants}
                >
                  {catEffects.map((effect) => (
                    <motion.div key={effect.id} variants={cardVariants}>
                      <EffectCard
                        id={effect.id}
                        name={effect.name}
                        description={effect.description}
                        cssCode={effect.cssCode}
                      >
                        {effectDemoMap[effect.id] ?? <div className="text-white/20 text-xs font-mono">Demo coming soon</div>}
                      </EffectCard>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>
            );
          })}

        {/* External Resources */}
        <section id="external" className="mt-10 sm:mt-12 md:mt-16 mb-6 sm:mb-8">
          <ExternalSearchPanel />
        </section>
      </main>

      {/* Footer — clean, no security jargon */}
      <footer className="mt-auto border-t border-amber-500/10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 md:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-500/10">
                <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-500" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-white font-sans">CSS Effects</div>
                <div className="text-[10px] sm:text-xs text-white/30 font-mono">Curated CSS effects library</div>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-6 text-[10px] sm:text-xs text-white/25 font-mono">
              <span>{effects.length} effects</span>
              <span className="text-white/10">·</span>
              <span>Pure CSS</span>
              <span className="text-white/10">·</span>
              <span>Zero deps</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
