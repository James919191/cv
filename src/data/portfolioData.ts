export type CaseStudyCategory =
  | 'All'
  | 'Design Systems'
  | 'Product Design'
  | 'Frontend Engineering';

export type VisualVariant =
  | 'tokens'
  | 'canvas'
  | 'telemetry'
  | 'checkout'
  | 'timeline'
  | 'editor';

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<CaseStudyCategory, 'All'>;
  year: string;
  client: string;
  role: string;
  readTime: string;
  summary: string;
  skills: string[];
  visualVariant: VisualVariant;
  metrics: CaseStudyMetric[];
  writeUp: {
    challenge: string;
    approach: string;
    engineeringDetail: string;
    outcome: string;
    architectureNotes: string[];
  };
}

export interface CareerMilestone {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  impactMetric: string;
  highlights: string[];
  skills: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    years: string;
    focus: string;
  }[];
}

export const CATEGORIES: CaseStudyCategory[] = [
  'All',
  'Design Systems',
  'Product Design',
  'Frontend Engineering',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kestrel-design-system',
    index: '01',
    title: 'Kestrel Multi-Brand Design System',
    subtitle: 'Unified token architecture across 14 web applications',
    category: 'Design Systems',
    year: '2025',
    client: 'Kestrel Financial Cloud',
    role: 'Staff Product Designer & UI Architect',
    readTime: '6 min read',
    summary:
      'Designed and engineered a multi-theme semantic token pipeline and accessible React primitive library adopted by 48 product engineers.',
    skills: ['Design Tokens', 'Figma', 'TypeScript', 'React', 'Accessibility'],
    visualVariant: 'tokens',
    metrics: [
      { value: '-42%', label: 'CSS payload across 14 apps in Q2 2025' },
      { value: '100%', label: 'WCAG AA contrast compliance on automated audit' },
      { value: '3.2x', label: 'Faster feature UI handoff over 6 months' },
    ],
    writeUp: {
      challenge:
        'Four acquired fintech products operated with divergent component forks, inconsistent focus states, and duplicate Tailwind configurations that stalled cross-product releases.',
      approach:
        'Consolidated 190 ad-hoc color variables into a three-tier semantic token graph (primitive, semantic, component) synced directly between Figma Variables and CSS custom properties.',
      engineeringDetail:
        'Built zero-runtime React primitives on top of Radix-style keyboard roving tabindex patterns, publishing tree-shakeable ESM packages with visual regression snapshots in CI.',
      outcome:
        'Reduced front-end styling bugs by 61% over two quarters and enabled instant light/dark/high-contrast theme switching without per-component overrides.',
      architectureNotes: [
        'Style Dictionary transform generating strict TypeScript token types and CSS variables.',
        'Automated contrast gate checking foreground/background pairs at build time.',
        'Storybook interactive spec sheet paired with live Figma Dev Mode annotations.',
      ],
    },
  },
  {
    id: 'meridian-canvas-studio',
    index: '02',
    title: 'Meridian Spatial Flow Editor',
    subtitle: '60fps node-graph canvas for workflow orchestration',
    category: 'Frontend Engineering',
    year: '2025',
    client: 'Meridian Automation',
    role: 'Lead Frontend Engineer',
    readTime: '7 min read',
    summary:
      'Architected a pan-and-zoom vector workspace capable of rendering 1,200 connected workflow nodes with deterministic undo/redo.',
    skills: ['TypeScript', 'React', 'State Machines', 'WebGL / SVG', 'Motion Architecture'],
    visualVariant: 'canvas',
    metrics: [
      { value: '16.2ms', label: 'P95 frame time at 1,200 active nodes' },
      { value: '-68%', label: 'Memory footprint after viewport culling' },
      { value: '4.9/5', label: 'Power-user satisfaction in Q1 usability study' },
    ],
    writeUp: {
      challenge:
        'The legacy DOM-heavy diagramming surface dropped below 15fps once workflows exceeded 120 steps, breaking drag precision and keyboard navigation.',
      approach:
        'Separated graph topology state from viewport transform math, introducing spatial quadtree hit-testing and SVG edge batching layered beneath crisp HTML node headers.',
      engineeringDetail:
        'Implemented an immutable command-log state machine for multi-user conflict-free undo/redo, plus pointer-capture drag gestures with sub-pixel snapping.',
      outcome:
        'Unlocked enterprise pipeline templates up to 1,200 nodes while preserving native screen-reader tree traversal for every step on the canvas.',
      architectureNotes: [
        'Quadtree spatial index limiting DOM mounting strictly to visible viewport bounds.',
        'Command pattern reducer enabling O(1) undo/redo snapshots without deep cloning.',
        'Keyboard-first node wiring mode supporting full canvas authoring without a mouse.',
      ],
    },
  },
  {
    id: 'lumen-checkout-flow',
    index: '03',
    title: 'Lumen Frictionless Checkout Redesign',
    subtitle: 'Progressive disclosure & localized payment flows',
    category: 'Product Design',
    year: '2024',
    client: 'Lumen Commerce',
    role: 'Senior Product Designer',
    readTime: '5 min read',
    summary:
      'Redesigned a five-step B2B procurement checkout into a single adaptive sheet with inline validation and transparent duty estimation.',
    skills: ['Figma', 'Product Strategy', 'Accessibility', 'Tailwind CSS', 'TypeScript'],
    visualVariant: 'checkout',
    metrics: [
      { value: '+31%', label: 'Checkout completion across 90-day rollout' },
      { value: '-54%', label: 'Address validation errors at submission' },
      { value: '19s', label: 'Median reduction in time-to-purchase' },
    ],
    writeUp: {
      challenge:
        'International buyers abandoned orders at the shipping-and-tax step due to hidden customs fees, premature error banners, and clunky multi-page reloads.',
      approach:
        'Shadowed 18 procurement leads and mapped drop-off telemetry to design a single-column progressive flow with live order summary anchoring.',
      engineeringDetail:
        'Prototyped interactive React states with optimistic tax calculation, postcode-first address lookup, and resilient error recovery preserving user input across refreshes.',
      outcome:
        'Lifted conversion by 31% across 14 European and APAC markets while cutting support tickets related to billing mismatches in half.',
      architectureNotes: [
        'Field-level blur validation replacing aggressive premature red error states.',
        'Sticky summary rail adapting cleanly into an expandable drawer on mobile viewports.',
        'Localized currency and invoice PO formatting tested across 9 languages.',
      ],
    },
  },
  {
    id: 'verge-observability-ui',
    index: '04',
    title: 'Verge Trace & Latency Workbench',
    subtitle: 'High-density waterfall timelines for distributed systems',
    category: 'Frontend Engineering',
    year: '2024',
    client: 'Verge Infrastructure',
    role: 'Senior Frontend Engineer',
    readTime: '6 min read',
    summary:
      'Engineered virtualized flamegraph and span waterfall views allowing SRE teams to inspect million-span traces without browser stutter.',
    skills: ['TypeScript', 'React', 'WebGL / SVG', 'GraphQL', 'Tailwind CSS'],
    visualVariant: 'telemetry',
    metrics: [
      { value: '120k', label: 'Spans scrubbed smoothly per trace view' },
      { value: '<80ms', label: 'Filter query response on cached spans' },
      { value: '-35%', label: 'Mean time to root-cause diagnosis' },
    ],
    writeUp: {
      challenge:
        'Engineers debugging production incidents waited up to 9 seconds for large trace trees to parse and render in browser memory.',
      approach:
        'Moved span indexing into a dedicated Web Worker returning typed array buffers, paired with tabular monospace alignment for microsecond comparisons.',
      engineeringDetail:
        'Designed a synchronized ruler, virtualized tree table, and keyboard range-scrubber (`[` and `]`) that keeps scroll offset locked during live filtering.',
      outcome:
        'Cut median incident triage time by 35% and became the primary diagnostic view for over 4,000 daily active engineers.',
      architectureNotes: [
        'Web Worker binary tree flattening eliminating main-thread layout thrash.',
        'Tabular numeric alignment across duration, offset, and payload columns.',
        'Shareable URL state encoding active span selection, zoom window, and filter predicates.',
      ],
    },
  },
  {
    id: 'atelier-editorial-cms',
    index: '05',
    title: 'Atelier Monograph Publishing Suite',
    subtitle: 'Distraction-free block composer for cultural journals',
    category: 'Product Design',
    year: '2023',
    client: 'Atelier Press',
    role: 'Product Designer & Frontend Prototyper',
    readTime: '5 min read',
    summary:
      'Crafted an editorial layout composer pairing print-inspired typography presets with live responsive grid previews.',
    skills: ['Figma', 'Product Strategy', 'Motion Architecture', 'React', 'Design Tokens'],
    visualVariant: 'editor',
    metrics: [
      { value: '2.4x', label: 'Faster issue assembly per editorial cycle' },
      { value: '0', label: 'Custom CSS overrides needed by editors' },
      { value: '+44%', label: 'Reader article completion rate over 6 months' },
    ],
    writeUp: {
      challenge:
        'Art directors had to write fragile HTML snippets inside a legacy CMS to achieve asymmetric image captions and balanced serif pull-quotes.',
      approach:
        'Created a constrained typographic layout grammar—six curated spread patterns that preserve rhythm and optical line length automatically.',
      engineeringDetail:
        'Implemented an accessible slash-command block menu and live mobile/desktop split preview using shared Tailwind v4 layout primitives.',
      outcome:
        'Enabled editors to ship bi-weekly digital monographs independently while increasing average reader scroll depth by 44%.',
      architectureNotes: [
        'Constrained measure rules keeping prose strictly between 62ch and 70ch.',
        'Print-style figure caption alignment synced with responsive aspect-ratio locks.',
        'Subtle 180ms easing transitions honoring prefers-reduced-motion.',
      ],
    },
  },
  {
    id: 'atlas-roadmap-planner',
    index: '06',
    title: 'Atlas Quarterly Planning Grid',
    subtitle: 'Accessible capacity & dependency timeline for product teams',
    category: 'Design Systems',
    year: '2023',
    client: 'Atlas Workspace',
    role: 'Product Designer & UI Engineer',
    readTime: '4 min read',
    summary:
      'Designed and shipped a keyboard-navigable roadmap matrix combining structured dependency tracking with clean editorial clarity.',
    skills: ['Accessibility', 'React', 'TypeScript', 'State Machines', 'Tailwind CSS'],
    visualVariant: 'timeline',
    metrics: [
      { value: '98/100', label: 'Keyboard & screen-reader task completion' },
      { value: '-47%', label: 'Time spent reconciling quarterly status decks' },
      { value: '18k+', label: 'Weekly active product managers onboarded' },
    ],
    writeUp: {
      challenge:
        'Existing Gantt tools overwhelmed teams with neon status pills and tiny drag handles that failed completely for keyboard-only users.',
      approach:
        'Replaced visual noise with high-contrast monochrome lanes, hairline quarter markers, and explicit dependency callouts on focus.',
      engineeringDetail:
        'Built roving grid keyboard navigation (`Arrow` keys + `Shift+Arrow` duration adjustments) backed by deterministic date-snap collision logic.',
      outcome:
        'Adopted across 300+ enterprise product organizations as their single source of truth for quarterly engineering alignment.',
      architectureNotes: [
        'ARIA grid role implementation with live announcement of date-range changes.',
        'Zero pill clutter—milestone metadata rendered as clean tabular text.',
        'Deterministic collision solver preventing overlapping sprint allocations.',
      ],
    },
  },
];

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    id: 'kestrel-2024',
    period: '2024 – Present',
    role: 'Staff Product Designer & Frontend Architect',
    company: 'Kestrel Financial Cloud',
    location: 'Remote / Europe',
    type: 'Full-time',
    summary:
      'Leading design systems architecture and core frontend craft across 14 financial web applications, bridging Figma token governance with production React packages.',
    impactMetric: '48 engineers adopting unified UI primitives across 14 apps',
    highlights: [
      'Authored the multi-brand semantic token architecture and automated WCAG AA contrast CI pipeline.',
      'Mentored 9 product designers and UI engineers on accessible interaction patterns and performance budgets.',
      'Partnered with platform leads to reduce shared frontend bundle weight by 42% in two quarters.',
    ],
    skills: ['Design Tokens', 'TypeScript', 'React', 'Accessibility', 'Figma'],
  },
  {
    id: 'meridian-2021',
    period: '2021 – 2024',
    role: 'Senior Frontend Engineer & Design Systems Lead',
    company: 'Meridian Automation',
    location: 'Berlin / Remote',
    type: 'Full-time',
    summary:
      'Owned visual editor architecture and interaction design for Meridian’s flagship workflow builder, scaling canvas rendering and state reliability for enterprise teams.',
    impactMetric: '60fps spatial canvas serving 1,200-node enterprise workflows',
    highlights: [
      'Rebuilt the node-graph canvas with quadtree viewport culling and immutable undo/redo state machines.',
      'Established a cross-functional design engineering review cadence cutting UI regressions by half.',
      'Shipped keyboard-first workflow authoring and live trace inspection tools.',
    ],
    skills: ['TypeScript', 'React', 'State Machines', 'WebGL / SVG', 'Motion Architecture'],
  },
  {
    id: 'lumen-2019',
    period: '2019 – 2021',
    role: 'Product Designer & UI Engineer',
    company: 'Lumen Commerce',
    location: 'Amsterdam',
    type: 'Full-time',
    summary:
      'Designed and coded customer-facing checkout, localized billing, and merchant analytics experiences for European B2B storefronts.',
    impactMetric: '+31% checkout completion lift across 14 localized markets',
    highlights: [
      'Led user research and end-to-end redesign of the international B2B procurement checkout.',
      'Built production React prototypes validated in moderated usability sessions prior to release.',
      'Standardized responsive form validation and error recovery patterns across storefront teams.',
    ],
    skills: ['Figma', 'Product Strategy', 'Tailwind CSS', 'React', 'Accessibility'],
  },
  {
    id: 'atelier-2017',
    period: '2017 – 2019',
    role: 'Frontend Developer & Visual Designer',
    company: 'Atelier Digital Studio',
    location: 'Tashkent',
    type: 'Studio',
    summary:
      'Crafted editorial web experiences, custom typography systems, and interactive brand launches for cultural institutions and early-stage software startups.',
    impactMetric: '19 bespoke editorial & product launches shipped on schedule',
    highlights: [
      'Translated editorial print grids into fluid CSS Grid and sub-pixel typographic systems.',
      'Engineered lightweight vanilla TypeScript and React interfaces hitting 98+ Lighthouse scores.',
      'Built custom SVG data stories and interactive brand guidelines.',
    ],
    skills: ['Tailwind CSS', 'Motion Architecture', 'Figma', 'WebGL / SVG', 'Product Strategy'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'design-craft',
    title: 'Product & Systems Design',
    description: 'Structuring clarity across complex workflows, typography, and scalable design languages.',
    skills: [
      { name: 'Design Tokens', years: '5 yrs', focus: 'Multi-brand semantic theming' },
      { name: 'Figma', years: '7 yrs', focus: 'Variable systems & interactive specs' },
      { name: 'Product Strategy', years: '6 yrs', focus: 'Research synthesis & flow architecture' },
      { name: 'Accessibility', years: '6 yrs', focus: 'WCAG AA, ARIA & keyboard navigation' },
    ],
  },
  {
    id: 'frontend-architecture',
    title: 'Frontend Engineering',
    description: 'Building resilient, fast, and maintainable interfaces in typed modern web stacks.',
    skills: [
      { name: 'TypeScript', years: '7 yrs', focus: 'Strict domain modeling & APIs' },
      { name: 'React', years: '7 yrs', focus: 'Accessible primitives & performance' },
      { name: 'Tailwind CSS', years: '5 yrs', focus: 'Design-token-backed utility systems' },
      { name: 'State Machines', years: '4 yrs', focus: 'Deterministic editor & form flows' },
    ],
  },
  {
    id: 'interaction-graphics',
    title: 'Interaction & Data Visuals',
    description: 'Expressive motion and high-density vector graphics tuned to 60fps budgets.',
    skills: [
      { name: 'WebGL / SVG', years: '5 yrs', focus: 'Node canvases & trace waterfalls' },
      { name: 'Motion Architecture', years: '6 yrs', focus: 'Compositor-only physics & reduced motion' },
      { name: 'GraphQL', years: '4 yrs', focus: 'Normalized client caching & pagination' },
    ],
  },
];
