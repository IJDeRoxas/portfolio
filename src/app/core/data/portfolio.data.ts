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
  brand: 'Irish John De Roxas',
  fullName: 'Irish John De Roxas',
  initials: 'ID',
  githubUrl: 'https://github.com/IrishJohnDeRoxas',
  avatarUrl: 'https://avatars.githubusercontent.com/u/130420879?v=4',
  roleHeadline: 'Software Engineer — TypeScript · Elixir · C#',
  heroLead:
    'I build websites and apps that people actually enjoy using — fast, reliable, and thoughtfully crafted, with a soft spot for open source.',
  availability: 'Open to collaborations and interesting engineering work',
  location: 'Makati, Philippines',
  email: 'irishjohnderoxas@gmail.com',
  quote:
    'Good software comes from understanding the problem deeply, choosing simple tools that fit, and caring about the details users actually feel.',
  marqueeItems: [
    'TypeScript',
    'Elixir & Phoenix LiveView',
    'C# & .NET',
    'Angular 22',
    'NestJS',
    'PostgreSQL',
    'Stockfish WASM',
    'Tailwind CSS',
    'Open Source',
  ],
} as const;

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'sabiochess',
    index: '01',
    title: 'SabioChess',
    summary:
      'Free, fast, local-first chess analysis platform and Chrome extension powered by Stockfish WASM — unlimited game reviews with an on-device AI voice coach.',
    category: 'product',
    discipline: 'Open Source Product',
    year: '2026',
    role: 'Creator & Maintainer',
    stackLine: 'Angular 22 · Stockfish WASM · Web Workers · Neural TTS',
    problem:
      'Full chess game reviews are paywalled on major platforms, limited to one per day on free tiers, and every alternative ships your games to a cloud engine instead of analyzing them where you are.',
    approach:
      'Built a completely client-side analysis platform: Stockfish v18 WASM runs multithreaded in Web Workers, a 7-tier move classification system grades every move, and an on-device neural TTS speaks coaching commentary — all in the browser with zero servers. A Manifest V3 Chrome extension imports Chess.com and Lichess games in one click.',
    outcome:
      'Live at sabiochess.com with a published Chrome Web Store extension, open-sourced under GPL-3.0 — unlimited reviews, 100% private, completely free.',
    liveUrl: 'https://sabiochess.com',
    repoUrl: 'https://github.com/IrishJohnDeRoxas/sabiochess',
    previewKind: 'data-stream',
    slides: [
      {
        id: 'sabiochess-1',
        caption: 'Multithreaded Stockfish WASM engine analysis running entirely in browser workers',
        kind: 'data-stream',
        metric: 'Multi-PV · zero servers',
      },
      {
        id: 'sabiochess-2',
        caption: '1-click game import from Chess.com and Lichess via the MV3 Chrome extension',
        kind: 'design-system',
        metric: 'Chrome Web Store',
      },
    ],
  },
  {
    id: 'method-runner',
    index: '02',
    title: 'MethodRunner',
    summary:
      'Dynamic C# console utility that discovers and executes static methods at runtime through .NET Reflection — test algorithms and interview questions without touching the entry point.',
    category: 'engineering',
    discipline: 'Developer Tooling',
    year: '2026',
    role: 'Creator',
    stackLine: 'C# · .NET 7 · Reflection · Spectre.Console',
    problem:
      'When practicing algorithms or drilling interview questions, running each solution meant repeatedly editing the program entry point, rebuilding, and re-running — breaking the practice flow.',
    approach:
      'Used .NET Reflection to scan target classes for public static methods and populate an interactive Spectre.Console menu with selection prompts and status spinners. Method signatures are read dynamically to prompt for typed parameters — strings, integers, or lists — with Regex validation and Convert.ChangeType casting.',
    outcome:
      'Select any method from a live menu, feed it inputs, and see the returned value with exact execution time in milliseconds — no manual wiring for every test case.',
    liveUrl: '',
    repoUrl: 'https://github.com/IrishJohnDeRoxas/MethodRunner',
    previewKind: 'motion-canvas',
    slides: [
      {
        id: 'methodrunner-1',
        caption: 'Reflection-driven method discovery populating an interactive Spectre.Console menu',
        kind: 'motion-canvas',
        metric: 'Zero entry-point edits',
      },
      {
        id: 'methodrunner-2',
        caption: 'Dynamic parameter injection with typed prompts and Regex-validated input',
        kind: 'editorial-grid',
        metric: 'ms-precision timing',
      },
    ],
  },
  {
    id: 'pento',
    index: '03',
    title: 'Pento',
    summary:
      'A hands-on implementation of Programming Phoenix LiveView — the Pragmatic Programmers’ interactive Elixir web development course without writing any JavaScript.',
    category: 'experiment',
    discipline: 'Learning Lab',
    year: '2025',
    role: 'Author of my take',
    stackLine: 'Elixir · Phoenix LiveView · PostgreSQL',
    problem:
      'Server-rendered realtime UI is easy to get wrong; I wanted to genuinely understand LiveView’s process model, OTP foundations, and pub-sub patterns rather than skim the surface.',
    approach:
      'Worked through the book project by project — building LiveView modules backed by GenServer processes, modeling state in PostgreSQL with Ecto, and pushing reactive updates over Phoenix channels.',
    outcome:
      'A solid working grasp of Elixir and Phoenix LiveView now applied in production consultancy work.',
    liveUrl: '',
    repoUrl: 'https://github.com/IrishJohnDeRoxas/Pento',
    previewKind: 'editorial-grid',
    slides: [
      {
        id: 'pento-1',
        caption: 'LiveView modules driving reactive realtime UI with zero client-side JavaScript',
        kind: 'editorial-grid',
        metric: 'Elixir · OTP',
      },
      {
        id: 'pento-2',
        caption: 'Ecto schemas and PostgreSQL backing persistent game state',
        kind: 'design-system',
        metric: 'PostgreSQL',
      },
    ],
  },
];

export const PORTFOLIO_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2025 — Present',
    role: 'Software Engineer',
    company: 'CyberBrothers Consultancy Inc.',
    location: 'Makati, Philippines',
    summary:
      'Building full-stack web applications for clients with Angular frontends, NestJS backends, and PostgreSQL data layers.',
    highlights: [
      'Delivers end-to-end features across Angular UIs, NestJS APIs, and PostgreSQL schemas.',
      'Builds clean, responsive interfaces with Tailwind CSS in consultancy delivery.',
    ],
  },
  {
    id: 'exp-2',
    period: '2024 — 2025',
    role: 'Software Engineer',
    company: 'RHData Consultancy',
    location: 'Philippines',
    summary:
      'A year of full-stack development in Elixir — building realtime web applications with Phoenix LiveView, PostgreSQL, and Bootstrap.',
    highlights: [
      'Built server-rendered realtime features with Phoenix LiveView — no client-side JavaScript frameworks.',
      'Modeled application data with Ecto and PostgreSQL.',
      'Shipped polished interfaces on a Bootstrap foundation.',
    ],
  },
];

export const PORTFOLIO_CRAFT: readonly CraftArea[] = [
  {
    id: 'craft-frontend',
    area: '01 · Frontend',
    headline: 'Angular-first interfaces',
    description:
      'Standalone components, signal-driven state, OnPush change detection, and Tailwind CSS — interfaces that stay fast, accessible, and easy to change as products grow.',
    toolsLine: 'Angular 22 · TypeScript · Signals · Tailwind CSS',
  },
  {
    id: 'craft-backend',
    area: '02 · Backend',
    headline: 'Two runtimes, one standard of quality',
    description:
      'Elixir and Phoenix LiveView for realtime, fault-tolerant server-rendered apps — and NestJS with PostgreSQL when the ecosystem calls for Node. Both backed by careful data modeling.',
    toolsLine: 'Elixir · Phoenix LiveView · NestJS · PostgreSQL',
  },
  {
    id: 'craft-systems',
    area: '03 · Systems & Open Source',
    headline: 'Pushing the browser to its limits',
    description:
      'From running Stockfish WASM multithreaded in Web Workers to Manifest V3 Chrome extensions and .NET Reflection tooling — I enjoy the odd, interesting edges of the platforms I build on.',
    toolsLine: 'Stockfish WASM · Web Workers · Chrome MV3 · C# · .NET',
  },
];

export const PORTFOLIO_SOCIALS: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@IrishJohnDeRoxas',
    url: 'https://github.com/IrishJohnDeRoxas',
    icon: 'git-branch',
  },
  {
    id: 'website',
    label: 'SabioChess',
    handle: 'sabiochess.com',
    url: 'https://sabiochess.com',
    icon: 'globe',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'irishjohnderoxas@gmail.com',
    url: 'mailto:irishjohnderoxas@gmail.com',
    icon: 'mail',
  },
];
