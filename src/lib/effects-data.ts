export interface Effect {
  id: string;
  name: string;
  description: string;
  category: string;
  cssCode: string;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const categories: Category[] = [
  { id: "text", name: "Text Effects", icon: "Type", description: "Eye-catching text animations" },
  { id: "button", name: "Button Effects", icon: "MousePointerClick", description: "Interactive button styles" },
  { id: "card", name: "Card Effects", icon: "SquareStack", description: "Card hover and reveal effects" },
  { id: "background", name: "Backgrounds", icon: "Palette", description: "Animated backgrounds and patterns" },
  { id: "loading", name: "Loaders", icon: "Loader2", description: "Loading spinners and progress hints" },
  { id: "hover", name: "Hover Effects", icon: "Hand", description: "Hover interactions and feedback" },
  { id: "layout", name: "Layout Effects", icon: "LayoutGrid", description: "Smooth layout transitions" },
];

export const effects: Effect[] = [
  // ═══ TEXT EFFECTS ═══
  {
    id: "glitch-text",
    name: "Glitch Text",
    description: "Text that looks like a broken TV screen",
    category: "text",
    tags: ["broken", "tv", "digital"],
    cssCode: `.glitch-text {
  position: relative;
  font-size: 3rem;
  font-weight: 900;
  color: #fff;
}

.glitch-text::before,
.glitch-text::after {
  content: attr(data-text);
  position: absolute;
  top: 0; left: 0;
}

.glitch-text::before {
  color: #f59e0b;
  animation: glitch-shift 3s infinite linear;
}

.glitch-text::after {
  color: #4ade80;
  animation: glitch-shift-2 3s infinite linear;
}

@keyframes glitch-shift {
  0%, 100% { clip-path: inset(0 0 90% 0); transform: translate(-2px, 2px); }
  20% { clip-path: inset(30% 0 40% 0); transform: translate(2px, -1px); }
  40% { clip-path: inset(60% 0 10% 0); transform: translate(-1px, 1px); }
  60% { clip-path: inset(10% 0 70% 0); transform: translate(1px, -2px); }
  80% { clip-path: inset(80% 0 5% 0); transform: translate(-2px, 0); }
}

@keyframes glitch-shift-2 {
  0%, 100% { clip-path: inset(90% 0 0 0); transform: translate(2px, -2px); }
  20% { clip-path: inset(40% 0 30% 0); transform: translate(-2px, 1px); }
  40% { clip-path: inset(10% 0 60% 0); transform: translate(1px, -1px); }
  60% { clip-path: inset(70% 0 10% 0); transform: translate(-1px, 2px); }
  80% { clip-path: inset(5% 0 80% 0); transform: translate(2px, 0); }
}`,
  },
  {
    id: "neon-glow",
    name: "Neon Sign",
    description: "Text that glows like a neon sign on and off",
    category: "text",
    tags: ["neon", "glow", "light"],
    cssCode: `.neon-glow {
  font-size: 3rem;
  font-weight: 900;
  color: #fff;
  animation: neon-flicker 1.5s infinite alternate;
}

@keyframes neon-flicker {
  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
    text-shadow:
      0 0 4px #fff,
      0 0 11px #fff,
      0 0 19px #fff,
      0 0 40px #f59e0b,
      0 0 80px #f59e0b,
      0 0 90px #f59e0b;
  }
  20%, 24%, 55% { text-shadow: none; }
}`,
  },
  {
    id: "gradient-wave",
    name: "Color Flow",
    description: "Rainbow colors moving smoothly through text",
    category: "text",
    tags: ["rainbow", "color", "flow"],
    cssCode: `.gradient-wave {
  font-size: 3rem;
  font-weight: 900;
  background: linear-gradient(90deg, #f59e0b, #4ade80, #22c55e, #fbbf24, #f59e0b);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-wave 4s ease infinite;
}

@keyframes gradient-wave {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`,
  },
  {
    id: "typewriter",
    name: "Typewriter",
    description: "Text appears letter by letter with a blinking cursor",
    category: "text",
    tags: ["typing", "cursor", "old-school"],
    cssCode: `.typewriter {
  font-size: 1.5rem;
  font-weight: 700;
  font-family: monospace;
  overflow: hidden;
  white-space: nowrap;
  border-right: 3px solid currentColor;
  width: 0;
  animation:
    typewriter-type 2s steps(12) forwards,
    typewriter-cursor 0.75s step-end infinite;
}

@keyframes typewriter-type {
  from { width: 0; }
  to { width: 12ch; }
}

@keyframes typewriter-cursor {
  0%, 100% { border-color: transparent; }
  50% { border-color: currentColor; }
}`,
  },
  {
    id: "text-3d",
    name: "3D Depth",
    description: "Text that pops out with shadow layers and gentle rotation",
    category: "text",
    tags: ["3d", "shadow", "depth"],
    cssCode: `.text-3d {
  font-size: 3rem;
  font-weight: 900;
  color: #fff;
  text-shadow:
    1px 1px 0 #d97706,
    2px 2px 0 #b45309,
    3px 3px 0 #92400e,
    4px 4px 0 #78350f,
    5px 5px 0 #451a03,
    6px 6px 10px rgba(0,0,0,0.4);
  animation: text-3d-float 6s ease-in-out infinite;
}

@keyframes text-3d-float {
  0%, 100% { transform: perspective(500px) rotateX(0) rotateY(0); }
  25% { transform: perspective(500px) rotateX(5deg) rotateY(-5deg); }
  75% { transform: perspective(500px) rotateX(3deg) rotateY(-3deg); }
}`,
  },
  {
    id: "text-shimmer",
    name: "Gold Shimmer",
    description: "A shiny gold light sweeping across the text",
    category: "text",
    tags: ["gold", "shine", "metallic"],
    cssCode: `.text-shimmer {
  font-size: 3rem;
  font-weight: 900;
  background: linear-gradient(
    110deg,
    #1a1a1a 35%, #fbbf24 45%, #fde68a 50%, #fbbf24 55%, #1a1a1a 65%
  );
  background-size: 250% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: text-shimmer 3s ease-in-out infinite;
}

@keyframes text-shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}`,
  },
  {
    id: "text-bounce-in",
    name: "Bounce In",
    description: "Text bounces in from small to big with a spring effect",
    category: "text",
    tags: ["bounce", "spring", "entrance"],
    cssCode: `.text-bounce-in {
  font-size: 3rem;
  font-weight: 900;
  color: #fbbf24;
  animation: text-bounce-in 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes text-bounce-in {
  0% { transform: scale(0.3); opacity: 0; }
  50% { transform: scale(1.05); }
  70% { transform: scale(0.9); }
  100% { transform: scale(1); opacity: 1; }
}`,
  },
  {
    id: "text-blur-in",
    name: "Blur In",
    description: "Text fades in from a blurry state to sharp and clear",
    category: "text",
    tags: ["blur", "fade", "smooth"],
    cssCode: `.text-blur-in {
  font-size: 3rem;
  font-weight: 900;
  color: #4ade80;
  animation: text-blur-in 1s ease-out;
}

@keyframes text-blur-in {
  from { filter: blur(12px); opacity: 0; }
  to { filter: blur(0); opacity: 1; }
}`,
  },

  // ═══ BUTTON EFFECTS ═══
  {
    id: "btn-ripple",
    name: "Ripple Tap",
    description: "A water-like ripple spreads out from where you click",
    category: "button",
    tags: ["water", "ripple", "click"],
    cssCode: `.btn-ripple {
  position: relative;
  overflow: hidden;
  padding: 12px 32px;
  border: 2px solid #f59e0b;
  background: transparent;
  color: #f59e0b;
  font-weight: 700;
  cursor: pointer;
  border-radius: 8px;
}

.btn-ripple .ripple-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(245, 158, 11, 0.4);
  transform: scale(0);
  animation: btn-ripple-expand 0.6s linear;
  pointer-events: none;
}

@keyframes btn-ripple-expand {
  to { transform: scale(4); opacity: 0; }
}`,
  },
  {
    id: "btn-border-trace",
    name: "Border Trace",
    description: "A bright line follows the border when you hover",
    category: "button",
    tags: ["border", "line", "trace"],
    cssCode: `.btn-border-trace {
  position: relative;
  padding: 12px 32px;
  border: 2px solid rgba(34,197,94,0.3);
  background: transparent;
  color: #22c55e;
  font-weight: 700;
  overflow: hidden;
  cursor: pointer;
  border-radius: 8px;
}

.btn-border-trace::before {
  content: '';
  position: absolute;
  top: 0; left: -25%;
  width: 25%; height: 2px;
  background: #22c55e;
}

.btn-border-trace:hover::before {
  animation: border-trace-top 0.5s linear forwards;
}

@keyframes border-trace-top {
  from { left: -25%; }
  to { left: 100%; }
}`,
  },
  {
    id: "btn-fill-slide",
    name: "Fill Slide",
    description: "Color fills across the button from left to right on hover",
    category: "button",
    tags: ["fill", "slide", "color"],
    cssCode: `.btn-fill-slide {
  position: relative;
  padding: 12px 32px;
  border: 2px solid #f59e0b;
  background: transparent;
  color: #f59e0b;
  font-weight: 700;
  overflow: hidden;
  cursor: pointer;
  z-index: 1;
  transition: color 0.3s;
  border-radius: 8px;
}

.btn-fill-slide::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 0; height: 100%;
  background: #f59e0b;
  z-index: -1;
  transition: width 0.4s ease;
}

.btn-fill-slide:hover { color: #0a0a0a; }
.btn-fill-slide:hover::before { width: 100%; }`,
  },
  {
    id: "btn-shine",
    name: "Shine Sweep",
    description: "A flash of light sweeps across the button on hover",
    category: "button",
    tags: ["light", "flash", "shine"],
    cssCode: `.btn-shine {
  position: relative;
  padding: 12px 32px;
  border: 2px solid #4ade80;
  background: rgba(74,222,128,0.1);
  color: #4ade80;
  font-weight: 700;
  overflow: hidden;
  cursor: pointer;
  border-radius: 8px;
}

.btn-shine::before {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 50%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
}

.btn-shine:hover::before {
  animation: shine-sweep 0.6s ease forwards;
}

@keyframes shine-sweep {
  0% { left: -100%; }
  100% { left: 200%; }
}`,
  },
  {
    id: "btn-pulse",
    name: "Pulse Glow",
    description: "Button gently pulses with a warm glow to catch your eye",
    category: "button",
    tags: ["pulse", "glow", "attention"],
    cssCode: `.btn-pulse {
  padding: 12px 32px;
  border: 2px solid #f59e0b;
  background: rgba(245,158,11,0.15);
  color: #f59e0b;
  font-weight: 700;
  cursor: pointer;
  border-radius: 8px;
  animation: btn-pulse-glow 2s ease-in-out infinite;
}

@keyframes btn-pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(245,158,11,0.5); }
  50% { box-shadow: 0 0 20px 5px rgba(245,158,11,0.2); }
}`,
  },

  // ═══ CARD EFFECTS ═══
  {
    id: "card-spotlight",
    name: "Spotlight",
    description: "A light follows your mouse around the card",
    category: "card",
    tags: ["mouse", "light", "follow"],
    cssCode: `.card-spotlight {
  position: relative;
  background: rgba(20,20,20,0.9);
  border-radius: 16px;
  padding: 2rem;
  overflow: hidden;
  border: 1px solid rgba(245,158,11,0.1);
}

.card-spotlight::before {
  content: '';
  position: absolute;
  width: 200px; height: 200px;
  background: radial-gradient(circle, rgba(245,158,11,0.3), transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
}

.card-spotlight:hover::before { opacity: 1; }

/* Use JS to move the light:
   card.style.setProperty('--x', e.clientX - rect.left + 'px');
   card.style.setProperty('--y', e.clientY - rect.top + 'px'); */`,
  },
  {
    id: "card-glassmorphism",
    name: "Frosted Glass",
    description: "Card with a frosted glass look — see-through with blur",
    category: "card",
    tags: ["glass", "frost", "blur"],
    cssCode: `.card-glass {
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0,0,0,0.2);
}`,
  },
  {
    id: "card-hover-lift",
    name: "Hover Lift",
    description: "Card floats up and casts a shadow when you hover",
    category: "card",
    tags: ["lift", "float", "shadow"],
    cssCode: `.card-hover-lift {
  background: #141414;
  border: 1px solid rgba(245,158,11,0.12);
  border-radius: 16px;
  padding: 2rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.card-hover-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(245,158,11,0.12);
}`,
  },
  {
    id: "card-flip",
    name: "3D Flip",
    description: "Card flips over to show a different side on hover",
    category: "card",
    tags: ["flip", "3d", "rotate"],
    cssCode: `.card-flip-container {
  perspective: 1000px;
  width: 240px; height: 160px;
}

.card-flip-inner {
  position: relative;
  width: 100%; height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.card-flip-container:hover .card-flip-inner {
  transform: rotateY(180deg);
}

.card-flip-front, .card-flip-back {
  position: absolute;
  width: 100%; height: 100%;
  backface-visibility: hidden;
  border-radius: 16px;
}

.card-flip-front {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #0a0a0a;
}

.card-flip-back {
  background: linear-gradient(135deg, #4ade80, #22c55e);
  color: #0a0a0a;
  transform: rotateY(180deg);
}`,
  },

  // ═══ BACKGROUND EFFECTS ═══
  {
    id: "bg-aurora",
    name: "Northern Lights",
    description: "Soft glowing colors moving like the aurora in the sky",
    category: "background",
    tags: ["aurora", "glow", "sky"],
    cssCode: `.bg-aurora {
  position: relative;
  overflow: hidden;
  background: #0a0a0a;
}

.bg-aurora .layer {
  position: absolute;
  width: 150%; height: 150%;
  top: -25%; left: -25%;
  filter: blur(80px);
  opacity: 0.5;
}

.bg-aurora .layer-1 {
  background: radial-gradient(circle, #f59e0b, transparent 60%);
  animation: aurora-1 12s ease-in-out infinite;
}

.bg-aurora .layer-2 {
  background: radial-gradient(circle, #4ade80, transparent 60%);
  animation: aurora-2 15s ease-in-out infinite;
}

@keyframes aurora-1 {
  0%, 100% { transform: translate(0,0) scale(1); }
  50% { transform: translate(-20px,20px) scale(0.9); }
}`,
  },
  {
    id: "bg-floating-orbs",
    name: "Floating Orbs",
    description: "Soft glowing circles gently drifting around",
    category: "background",
    tags: ["orbs", "floating", "soft"],
    cssCode: `.bg-floating-orbs {
  position: relative;
  overflow: hidden;
  background: #0a0a0a;
}

.bg-floating-orbs .orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
}

.bg-floating-orbs .orb-1 {
  width: 200px; height: 200px;
  background: radial-gradient(circle, #f59e0b, transparent);
  animation: float-orb-1 8s ease-in-out infinite;
}

@keyframes float-orb-1 {
  0%, 100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(30px,-50px) scale(1.1); }
  66% { transform: translate(-20px,20px) scale(0.9); }
}`,
  },
  {
    id: "bg-gradient-mesh",
    name: "Gradient Mesh",
    description: "Colors blending and shifting like a lava lamp",
    category: "background",
    tags: ["mesh", "blend", "lava"],
    cssCode: `.bg-gradient-mesh {
  position: relative;
  overflow: hidden;
  background: #0a0a0a;
}

.bg-gradient-mesh .blob {
  position: absolute;
  width: 120%; height: 120%;
  top: -10%; left: -10%;
  filter: blur(60px);
  opacity: 0.6;
  mix-blend-mode: screen;
}

.bg-gradient-mesh .blob-1 {
  background: radial-gradient(at 30% 30%, #f59e0b, transparent 50%);
  animation: mesh-move-1 10s ease-in-out infinite;
}

@keyframes mesh-move-1 {
  0%, 100% { transform: translate(0,0) scale(1); }
  50% { transform: translate(-5%,10%) scale(0.9); }
}`,
  },
  {
    id: "bg-particles",
    name: "Rising Dots",
    description: "Tiny dots floating upward like sparks from a fire",
    category: "background",
    tags: ["dots", "rising", "sparks"],
    cssCode: `.bg-particles {
  position: relative;
  overflow: hidden;
  background: #0a0a0a;
}

.bg-particles .dot {
  position: absolute;
  width: 4px; height: 4px;
  border-radius: 50%;
  animation: particle-rise linear infinite;
}

.bg-particles .dot:nth-child(1) {
  left: 15%; animation-duration: 6s; background: #f59e0b;
}
.bg-particles .dot:nth-child(2) {
  left: 35%; animation-duration: 8s; background: #4ade80;
}

@keyframes particle-rise {
  0% { bottom: -5%; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 0.5; }
  100% { bottom: 105%; opacity: 0; }
}`,
  },
  {
    id: "bg-rain",
    name: "Digital Rain",
    description: "Lines falling down like the Matrix movie effect",
    category: "background",
    tags: ["rain", "matrix", "falling"],
    cssCode: `.bg-rain {
  position: relative;
  overflow: hidden;
  background: #0a0a0a;
}

.bg-rain .drop {
  position: absolute;
  width: 2px;
  background: linear-gradient(to bottom, transparent, #4ade80);
  animation: rain-fall linear infinite;
}

.bg-rain .drop:nth-child(1) { left: 10%; height: 30px; animation-duration: 1.2s; animation-delay: 0s; }
.bg-rain .drop:nth-child(2) { left: 30%; height: 20px; animation-duration: 1.5s; animation-delay: 0.3s; }
.bg-rain .drop:nth-child(3) { left: 50%; height: 25px; animation-duration: 1s; animation-delay: 0.6s; }
.bg-rain .drop:nth-child(4) { left: 70%; height: 35px; animation-duration: 1.3s; animation-delay: 0.2s; }
.bg-rain .drop:nth-child(5) { left: 90%; height: 20px; animation-duration: 1.6s; animation-delay: 0.8s; }

@keyframes rain-fall {
  0% { top: -10%; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 0.6; }
  100% { top: 110%; opacity: 0; }
}`,
  },

  // ═══ LOADING EFFECTS ═══
  {
    id: "loader-pulse-ring",
    name: "Pulse Ring",
    description: "Rings that grow outward and fade away, one after another",
    category: "loading",
    tags: ["ring", "pulse", "grow"],
    cssCode: `.loader-pulse-ring {
  position: relative;
  width: 60px; height: 60px;
}

.loader-pulse-ring span {
  position: absolute; inset: 0;
  border: 3px solid #f59e0b;
  border-radius: 50%;
  animation: pulse-ring-expand 1.5s ease-out infinite;
}

.loader-pulse-ring span:nth-child(2) { animation-delay: 0.5s; }
.loader-pulse-ring span:nth-child(3) { animation-delay: 1s; }

@keyframes pulse-ring-expand {
  0% { transform: scale(0.5); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}`,
  },
  {
    id: "loader-morphing",
    name: "Morphing Blob",
    description: "A shape that keeps changing form like a living thing",
    category: "loading",
    tags: ["blob", "morph", "organic"],
    cssCode: `.loader-morphing {
  width: 60px; height: 60px;
  background: linear-gradient(135deg, #f59e0b, #22c55e);
  animation: morph-shape 4s ease-in-out infinite;
}

@keyframes morph-shape {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  25% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  50% { border-radius: 50% 60% 30% 60% / 30% 60% 70% 40%; }
  75% { border-radius: 60% 30% 60% 40% / 70% 40% 50% 60%; }
}`,
  },
  {
    id: "loader-wave-dots",
    name: "Wave Dots",
    description: "Dots bouncing up and down in a wave pattern",
    category: "loading",
    tags: ["wave", "dots", "bounce"],
    cssCode: `.loader-wave-dots {
  display: flex;
  gap: 8px;
  align-items: center;
}

.loader-wave-dots span {
  width: 12px; height: 12px;
  background: #4ade80;
  border-radius: 50%;
  animation: wave-dot 1.2s ease-in-out infinite;
}

.loader-wave-dots span:nth-child(1) { animation-delay: 0s; }
.loader-wave-dots span:nth-child(2) { animation-delay: 0.15s; }
.loader-wave-dots span:nth-child(3) { animation-delay: 0.3s; }
.loader-wave-dots span:nth-child(4) { animation-delay: 0.45s; }
.loader-wave-dots span:nth-child(5) { animation-delay: 0.6s; }

@keyframes wave-dot {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}`,
  },
  {
    id: "loader-orbital",
    name: "Orbit Spinner",
    description: "Dots going around in circles like planets orbiting",
    category: "loading",
    tags: ["orbit", "spin", "planet"],
    cssCode: `.loader-orbital {
  position: relative;
  width: 60px; height: 60px;
}

.loader-orbital .orbit {
  position: absolute; inset: 0;
  border-radius: 50%;
  animation: orbital-spin 2s linear infinite;
}

.loader-orbital .orbit-2 {
  inset: 12px;
  animation: orbital-spin-reverse 1.5s linear infinite;
}

.loader-orbital .dot {
  position: absolute;
  width: 8px; height: 8px;
  background: #f59e0b;
  border-radius: 50%;
  top: 0; left: 50%;
  transform: translateX(-50%);
}

@keyframes orbital-spin { to { transform: rotate(360deg); } }
@keyframes orbital-spin-reverse { to { transform: rotate(-360deg); } }`,
  },
  {
    id: "loader-dna",
    name: "DNA Helix",
    description: "Two strands twisting like a DNA chain",
    category: "loading",
    tags: ["dna", "twist", "science"],
    cssCode: `.loader-dna {
  display: flex;
  gap: 6px;
  align-items: center;
  perspective: 200px;
}

.loader-dna span {
  width: 6px; height: 20px;
  border-radius: 3px;
  animation: dna-rotate 1.5s ease-in-out infinite;
}

.loader-dna span:nth-child(odd) { background: #f59e0b; }
.loader-dna span:nth-child(even) { background: #4ade80; }
.loader-dna span:nth-child(2) { animation-delay: 0.1s; }
.loader-dna span:nth-child(3) { animation-delay: 0.2s; }
.loader-dna span:nth-child(4) { animation-delay: 0.3s; }
.loader-dna span:nth-child(5) { animation-delay: 0.4s; }
.loader-dna span:nth-child(6) { animation-delay: 0.5s; }

@keyframes dna-rotate {
  0%, 100% { transform: rotateY(0) scaleX(1); opacity: 1; }
  50% { transform: rotateY(180deg) scaleX(0.4); opacity: 0.3; }
}`,
  },
  {
    id: "loader-bars",
    name: "Equalizer Bars",
    description: "Bars bouncing up and down like a music equalizer",
    category: "loading",
    tags: ["bars", "music", "equalizer"],
    cssCode: `.loader-bars {
  display: flex;
  gap: 4px;
  align-items: flex-end;
  height: 40px;
}

.loader-bars span {
  width: 6px;
  background: #f59e0b;
  border-radius: 3px;
  animation: bars-wave 1s ease-in-out infinite;
  transform-origin: bottom;
}

.loader-bars span:nth-child(1) { animation-delay: 0s; }
.loader-bars span:nth-child(2) { animation-delay: 0.1s; }
.loader-bars span:nth-child(3) { animation-delay: 0.2s; }
.loader-bars span:nth-child(4) { animation-delay: 0.3s; }
.loader-bars span:nth-child(5) { animation-delay: 0.4s; }

@keyframes bars-wave {
  0%, 100% { transform: scaleY(0.4); }
  50% { transform: scaleY(1); }
}`,
  },
  {
    id: "loader-bouncing-dot",
    name: "Bouncing Dot",
    description: "A dot that appears, grows, and shrinks in a loop",
    category: "loading",
    tags: ["dot", "bounce", "simple"],
    cssCode: `.loader-bouncing-dot {
  width: 16px; height: 16px;
  background: #4ade80;
  border-radius: 50%;
  animation: dot-bounce 1.4s ease-in-out infinite both;
}

@keyframes dot-bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}`,
  },

  // ═══ HOVER EFFECTS ═══
  {
    id: "hover-underline-slide",
    name: "Underline Slide",
    description: "A colored line slides in under text when you hover",
    category: "hover",
    tags: ["underline", "link", "slide"],
    cssCode: `.hover-underline-slide {
  position: relative;
  display: inline-block;
  font-size: 1.25rem;
  font-weight: 700;
  color: #f59e0b;
  cursor: pointer;
}

.hover-underline-slide::after {
  content: '';
  position: absolute;
  bottom: -4px; left: 0;
  width: 100%; height: 3px;
  background: linear-gradient(90deg, #f59e0b, #22c55e);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.hover-underline-slide:hover::after {
  transform: scaleX(1);
}`,
  },
  {
    id: "hover-scale-glow",
    name: "Scale & Glow",
    description: "Element gets bigger and glows when you hover over it",
    category: "hover",
    tags: ["grow", "glow", "enlarge"],
    cssCode: `.hover-scale-glow {
  width: 80px; height: 80px;
  border-radius: 16px;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.hover-scale-glow:hover {
  transform: scale(1.15);
  box-shadow: 0 0 20px rgba(245,158,11,0.5), 0 0 40px rgba(245,158,11,0.2);
}`,
  },
  {
    id: "hover-shadow-expand",
    name: "Shadow Ring",
    description: "A ring of shadow expands outward from the element",
    category: "hover",
    tags: ["ring", "shadow", "expand"],
    cssCode: `.hover-shadow-expand {
  width: 80px; height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4ade80, #22c55e);
  cursor: pointer;
  animation: shadow-pulse 1.5s infinite;
}

@keyframes shadow-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
  50% { box-shadow: 0 0 0 15px rgba(34,197,94,0); }
}`,
  },
  {
    id: "hover-text-reveal",
    name: "Color Reveal",
    description: "Gray text turns colorful when you hover over it",
    category: "hover",
    tags: ["reveal", "color", "text"],
    cssCode: `.hover-text-reveal {
  position: relative;
  display: inline-block;
  font-size: 1.5rem;
  font-weight: 900;
  color: rgba(245,158,11,0.25);
  cursor: pointer;
  overflow: hidden;
}

.hover-text-reveal::before {
  content: attr(data-text);
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  color: #f59e0b;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.4s ease;
}

.hover-text-reveal:hover::before {
  clip-path: inset(0 0 0 0);
}`,
  },
  {
    id: "hover-icon-wiggle",
    name: "Wiggle",
    description: "Element wiggles side to side when you hover",
    category: "hover",
    tags: ["wiggle", "shake", "fun"],
    cssCode: `.hover-wiggle {
  width: 60px; height: 60px;
  border-radius: 12px;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  cursor: pointer;
  transition: transform 0.2s;
}

.hover-wiggle:hover {
  animation: icon-wiggle 0.5s ease-in-out;
}

@keyframes icon-wiggle {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-10deg); }
  75% { transform: rotate(10deg); }
}`,
  },

  // ═══ LAYOUT EFFECTS ═══
  {
    id: "layout-stagger",
    name: "Stagger Reveal",
    description: "Items appear one after another with a slight delay",
    category: "layout",
    tags: ["stagger", "appear", "delay"],
    cssCode: `.layout-stagger .item {
  opacity: 0;
  transform: translateY(20px);
  animation: stagger-in 0.5s ease forwards;
}

.layout-stagger .item:nth-child(1) { animation-delay: 0.1s; }
.layout-stagger .item:nth-child(2) { animation-delay: 0.2s; }
.layout-stagger .item:nth-child(3) { animation-delay: 0.3s; }
.layout-stagger .item:nth-child(4) { animation-delay: 0.4s; }

@keyframes stagger-in {
  to { opacity: 1; transform: translateY(0); }
}`,
  },
  {
    id: "layout-expand",
    name: "Expand & Collapse",
    description: "Content smoothly expands or collapses when toggled",
    category: "layout",
    tags: ["expand", "collapse", "toggle"],
    cssCode: `.expand-container {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s ease;
}

.expand-container.expanded {
  grid-template-rows: 1fr;
}

.expand-container > .expand-inner {
  overflow: hidden;
}

/* Toggle the "expanded" class via JavaScript */`,
  },
  {
    id: "layout-masonry-hover",
    name: "Masonry Shift",
    description: "Grid items stretch wider when you hover over them",
    category: "layout",
    tags: ["grid", "stretch", "masonry"],
    cssCode: `.layout-masonry-hover {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.layout-masonry-hover .item {
  background: #141414;
  border: 1px solid rgba(245,158,11,0.12);
  border-radius: 12px;
  padding: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
}

.layout-masonry-hover .item:hover {
  grid-column: span 2;
  border-color: rgba(245,158,11,0.3);
}`,
  },
];
