export type ProjectCategory = 'all' | 'product' | 'engineering' | 'experiment';

export type ProjectSlideKind = 'motion-canvas' | 'design-system' | 'spatial-audio' | 'data-stream' | 'editorial-grid';

export interface ProjectSlide {
  readonly id: string;
  readonly caption: string;
  readonly kind: ProjectSlideKind;
  readonly metric: string;
}

export interface PortfolioProject {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly category: Exclude<ProjectCategory, 'all'>;
  readonly discipline: string;
  readonly year: string;
  readonly role: string;
  readonly stackLine: string;
  readonly problem: string;
  readonly approach: string;
  readonly outcome: string;
  readonly liveUrl: string;
  readonly repoUrl: string;
  readonly previewKind: ProjectSlideKind;
  readonly slides: readonly ProjectSlide[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly summary: string;
  readonly highlights: readonly string[];
}

export interface CraftArea {
  readonly id: string;
  readonly area: string;
  readonly headline: string;
  readonly description: string;
  readonly toolsLine: string;
}

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly handle: string;
  readonly url: string;
  readonly icon: 'git-branch' | 'at-sign' | 'globe' | 'mail';
}

export const PORTFOLIO_PROFILE = {
  brand: 'heyhayann',
  fullName: 'Heyhayann',
  initials: 'HY',
  githubUrl: 'https://github.com/heyhayann',
  avatarUrl: 'https://avatars.githubusercontent.com/u/150419410?v=4',
  roleHeadline: 'Creative Technologist & Frontend Architect',
  heroLead:
    'Designing and engineering lively web products, tactile motion systems, and calm developer interfaces that feel effortless to use.',
  availability: 'Open for select collaborations and product builds',
  location: 'Singapore · UTC+8',
  email: 'hello@heyhayann.dev',
  quote:
    'Interfaces feel alive when typography carries the hierarchy, motion answers intent, and nothing unnecessary competes for attention.',
  marqueeItems: [
    'Interactive Web Architecture',
    'Angular Signal Systems',
    'Motion Choreography',
    'Design Engineering',
    'Accessible Primitives',
    'Performance Tuning',
  ],
} as const;

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'kinetix-studio',
    index: '01',
    title: 'Kinetix Motion Lab',
    summary: 'Browser-native timeline choreographer for spring physics and scroll-linked micro-interactions.',
    category: 'product',
    discipline: 'Product & Motion',
    year: '2026',
    role: 'Lead Design Engineer',
    stackLine: 'Angular Signals · Web Animations API · Tailwind CSS v4',
    problem:
      'Product teams struggled to preview real spring curves directly inside production UI layouts without exporting to heavy video tools.',
    approach:
      'Built a live timeline scrubber with instant curve inspection, frame-accurate playback controls, and copyable CSS/Angular motion presets.',
    outcome: 'Adopted across 14 internal product flows, cutting design-to-code motion handoff time in half.',
    liveUrl: 'https://heyhayann.dev/work/kinetix',
    repoUrl: 'https://github.com/heyhayann/kinetix-lab',
    previewKind: 'motion-canvas',
    slides: [
      {
        id: 'kinetix-1',
        caption: 'Live spring-curve scrubber synchronized with real DOM elements',
        kind: 'motion-canvas',
        metric: '60 fps native timeline',
      },
      {
        id: 'kinetix-2',
        caption: 'Tokenized easing presets exported directly to Angular animations',
        kind: 'design-system',
        metric: '18 physics presets',
      },
    ],
  },
  {
    id: 'monolith-tokens',
    index: '02',
    title: 'Monolith UI Foundations',
    summary: 'Accessible component architecture and semantic token pipeline powering multi-brand web apps.',
    category: 'engineering',
    discipline: 'Design Systems',
    year: '2026',
    role: 'Systems Architect',
    stackLine: 'Angular CDK · Kobo UI Patterns · CSS Custom Properties',
    problem:
      'Visual drift and inconsistent keyboard navigation across five separate frontends slowed down every feature release.',
    approach:
      'Unified accessibility primitives on Angular CDK overlays with strict semantic surface tokens supporting seamless light and dark modes.',
    outcome: 'Zero contrast regressions across 40+ components and full keyboard parity.',
    liveUrl: 'https://heyhayann.dev/work/monolith',
    repoUrl: 'https://github.com/heyhayann/monolith-ui',
    previewKind: 'design-system',
    slides: [
      {
        id: 'monolith-1',
        caption: 'Semantic token matrix adapting instantaneously between light and dark slate surfaces',
        kind: 'design-system',
        metric: 'WCAG AA verified',
      },
      {
        id: 'monolith-2',
        caption: 'Composable focus-trap and overlay primitives for drawers and command palettes',
        kind: 'editorial-grid',
        metric: '42 accessible primitives',
      },
    ],
  },
  {
    id: 'pulse-telemetry',
    index: '03',
    title: 'Pulse Stream Workbench',
    summary: 'High-frequency observability canvas turning noisy edge logs into calm, readable narratives.',
    category: 'engineering',
    discipline: 'Data Experience',
    year: '2025',
    role: 'Frontend Lead',
    stackLine: 'Angular OnPush · RxJS Streams · Virtualized Canvas',
    problem:
      'Engineers investigating live incidents faced janky tables and overwhelming visual clutter during traffic spikes.',
    approach:
      'Replaced dense boxed widgets with a fluid typographic stream, instant command-palette filtering, and keyboard-first row inspection.',
    outcome: 'Sustained smooth 60fps scrolling at 25,000 live events per minute.',
    liveUrl: 'https://heyhayann.dev/work/pulse',
    repoUrl: 'https://github.com/heyhayann/pulse-workbench',
    previewKind: 'data-stream',
    slides: [
      {
        id: 'pulse-1',
        caption: 'Sub-millisecond event stream with inline latency sparklines',
        kind: 'data-stream',
        metric: '25k events / min',
      },
      {
        id: 'pulse-2',
        caption: 'Slide-over trace inspector keeping context anchored to the main stream',
        kind: 'motion-canvas',
        metric: 'Zero layout shift',
      },
    ],
  },
  {
    id: 'folio-type',
    index: '04',
    title: 'Cadence Editorial Reader',
    summary: 'Distraction-free longform publishing engine with responsive rhythm and tactile page transitions.',
    category: 'product',
    discipline: 'Editorial Web',
    year: '2025',
    role: 'Creator & Designer',
    stackLine: 'Angular Standalone · Fluid Typography · View Transitions',
    problem:
      'Independent writers wanted digital essays to feel as composed as print monographs without sacrificing web interactivity.',
    approach:
      'Crafted an optical typographic scale, ambient reading progress indicator, and expandable margin notes without modal interruptions.',
    outcome: 'Featured in independent web showcases with 99/100 Lighthouse performance.',
    liveUrl: 'https://heyhayann.dev/work/cadence',
    repoUrl: 'https://github.com/heyhayann/cadence-reader',
    previewKind: 'editorial-grid',
    slides: [
      {
        id: 'cadence-1',
        caption: 'Asymmetric editorial rhythm with optical serif display headings',
        kind: 'editorial-grid',
        metric: '99 Lighthouse score',
      },
      {
        id: 'cadence-2',
        caption: 'Interactive split-pane comparison for drafting and live reading preview',
        kind: 'design-system',
        metric: 'Zero visual clutter',
      },
    ],
  },
  {
    id: 'resonance-synth',
    index: '05',
    title: 'Resonance Spatial Field',
    summary: 'Playful Web Audio synthesizer controlled through gesture-reactive typographic sliders.',
    category: 'experiment',
    discipline: 'Creative Coding',
    year: '2024',
    role: 'Creative Developer',
    stackLine: 'Web Audio API · Angular Signals · SVG Geometry',
    problem:
      'Audio tools in the browser often imitate skeuomorphic hardware knobs that feel stiff on trackpads and touchscreens.',
    approach:
      'Designed minimal geometric fields where pointer velocity modulates harmonic overtones, reverb decay, and visual wave tension.',
    outcome: 'Exhibited as an interactive browser study with over 18,000 community sessions.',
    liveUrl: 'https://heyhayann.dev/work/resonance',
    repoUrl: 'https://github.com/heyhayann/resonance-field',
    previewKind: 'spatial-audio',
    slides: [
      {
        id: 'resonance-1',
        caption: 'Harmonic waveform field responding smoothly to pointer momentum',
        kind: 'spatial-audio',
        metric: '12ms audio latency',
      },
      {
        id: 'resonance-2',
        caption: 'Minimal signal-driven parameter modulation without hardware skeuomorphism',
        kind: 'motion-canvas',
        metric: '18k+ live sessions',
      },
    ],
  },
];

export const PORTFOLIO_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2024 — Present',
    role: 'Principal Frontend & Design Engineer',
    company: 'Studio Northlight',
    location: 'Singapore',
    summary: 'Leading interactive product architecture, design systems, and motion engineering across flagship web apps.',
    highlights: [
      'Architected a signal-first Angular component foundation serving 6 customer-facing applications.',
      'Introduced keyboard command workflows and zero-clutter editorial layouts, improving task completion speed by 34%.',
      'Mentored engineers on accessibility, rendering performance, and tactile CSS/Web Animations choreography.',
    ],
  },
  {
    id: 'exp-2',
    period: '2022 — 2024',
    role: 'Senior UI Engineer',
    company: 'Verge Interactive',
    location: 'Remote',
    summary: 'Built high-craft creative tools, collaborative canvases, and real-time visualization interfaces.',
    highlights: [
      'Designed and shipped a multi-user timeline inspector handling tens of thousands of live updates smoothly.',
      'Partnered directly with brand designers to translate bespoke editorial typography into responsive web systems.',
    ],
  },
  {
    id: 'exp-3',
    period: '2020 — 2022',
    role: 'Frontend Developer',
    company: 'Arcadia Digital',
    location: 'Singapore',
    summary: 'Crafted marketing microsites, interactive product launches, and modular frontend templates.',
    highlights: [
      'Delivered 15+ custom web launches with strict performance budgets and cross-browser polish.',
      'Built reusable animation directives and accessible overlay utilities adopted team-wide.',
    ],
  },
];

export const PORTFOLIO_CRAFT: readonly CraftArea[] = [
  {
    id: 'craft-architecture',
    area: '01 · Architecture',
    headline: 'Signal-driven Angular at scale',
    description:
      'Clean standalone components, OnPush change detection, strict typed state, and modular feature boundaries that stay fast as products grow.',
    toolsLine: 'Angular 22 · TypeScript · Signals · RxJS · Router',
  },
  {
    id: 'craft-systems',
    area: '02 · Interface Craft',
    headline: 'Accessible primitives with restraint',
    description:
      'Editorial hierarchy, generous breathing room, keyboard-first navigation, and semantic theming across light and dark slate surfaces.',
    toolsLine: 'Kobo UI · Angular CDK · Tailwind CSS v4 · WAI-ARIA',
  },
  {
    id: 'craft-motion',
    area: '03 · Liveliness',
    headline: 'Purposeful motion & tactile feedback',
    description:
      'Scroll-linked reveals, responsive hover previews, smooth slide-over drawers, and micro-interactions that respect reduced-motion preferences.',
    toolsLine: 'Web Animations API · CSS Keyframes · IntersectionObserver',
  },
];

export const PORTFOLIO_SOCIALS: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@heyhayann',
    url: 'https://github.com/heyhayann',
    icon: 'git-branch',
  },
  {
    id: 'social',
    label: 'X / Threads',
    handle: '@heyhayann',
    url: 'https://x.com/heyhayann',
    icon: 'at-sign',
  },
  {
    id: 'website',
    label: 'Journal',
    handle: 'heyhayann.dev',
    url: 'https://heyhayann.dev',
    icon: 'globe',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'hello@heyhayann.dev',
    url: 'mailto:hello@heyhayann.dev',
    icon: 'mail',
  },
];
