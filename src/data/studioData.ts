import heroArtImg from '../assets/images/aura_art_hero_1798810212751.jpg';
import aboutArtImg from '../assets/images/aura_art_about_1798810212594.jpg';
import solisArtImg from '../assets/images/aura_art_solis_1798810212948.jpg';
import casaArtImg from '../assets/images/aura_art_casa_1798810215782.jpg';
import soraArtImg from '../assets/images/aura_art_sora_1798810215605.jpg';
import moraArtImg from '../assets/images/aura_art_mora_1798810215566.jpg';

/**
 * =========================================================================
 * EDITABLE CREATOR CONTENT
 * Edit any text, photo URL, link, or list in this file to update AURA.
 * =========================================================================
 */

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
  medium: string;
  summary: string;
  details: string[];
  /** Optional live repository or demo links */
  repoUrl?: string;
  liveUrl?: string;
  /** Optional note shown inside the detail modal */
  sourceLabel?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  output: string;
}

export interface SkillGroup {
  number: string;
  label: string;
  items: string[];
}

export const CREATOR_PROFILE = {
  brand: 'AURA',
  name: 'Sovana Pal',
  shortRole: 'Creative Student Developer',
  identityLine:
    'Creative Student Developer | Web & App Developer | Creative Artist-Coder',
  tagline: 'Code is my canvas. Creativity is my signature.',
  /**
   * Editable profile photo:
   * Paste an image URL or import a local photo (e.g. `import myPhoto from '../assets/me.jpg'`)
   * and assign it below to replace the minimalist SP monogram frame.
   */
  avatarUrl: '/assets/aistudio/IMG_20260803_163234_903_0424b2fc.jpg',
  avatarAlt: 'Sovana Pal profile artwork — botanical ink illustration with olive foliage and cream flowers',
  initials: 'SP',
  intro:
    'A creative student developer and artist-coder blending web and app development with expressive visual design to turn ideas into calm, useful digital experiences.',
  bio: [
    "I'm Sovana Pal — a creative student developer, web and app builder, and artist-coder who loves sitting at the crossroads of logic and imagination. I explore frontend development, UI/UX design, generative AI tools, and open-source software to craft interfaces that feel thoughtful, clean, and genuinely useful.",
    'Whether building responsive websites, experimenting with mobile apps, or shaping visual identities through code, I believe great software should carry the warmth and intention of art.',
  ],
  skillGroups: [
    {
      number: '01',
      label: 'Web Development',
      items: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      number: '02',
      label: 'App Development',
      items: ['Kotlin', 'Java'],
    },
    {
      number: '03',
      label: 'Programming Foundations',
      items: ['Python', 'C'],
    },
  ] as SkillGroup[],
  allSkills: [
    'HTML',
    'CSS',
    'JavaScript',
    'Python',
    'C',
    'Java',
    'Kotlin',
    'Web Development',
    'App Development',
  ],
  interests: [
    {
      number: '01',
      title: 'Frontend Development',
      description: 'Building responsive, accessible interfaces with semantic markup and clean structure.',
    },
    {
      number: '02',
      title: 'UI/UX Design',
      description: 'Shaping clear layouts, balanced typography, and intuitive user flows.',
    },
    {
      number: '03',
      title: 'Generative AI',
      description: 'Experimenting with AI-assisted tools and thoughtful creative workflows.',
    },
    {
      number: '04',
      title: 'JavaScript and React',
      description: 'Crafting reusable components, interactive states, and readable TypeScript code.',
    },
    {
      number: '05',
      title: 'Creative Web Experiences',
      description: 'Blending subtle motion, bespoke visual direction, and expressive web layouts.',
    },
    {
      number: '06',
      title: 'Open Source',
      description: 'Learning in public, sharing clean code, and contributing to creative projects.',
    },
  ],
};

export const STUDIO_MEDIA = {
  hero: {
    src: heroArtImg,
    alt: 'Abstract fine-art study featuring a sculpted matte olive arch crossed by a fluid charcoal ink brushstroke on textured cream cotton rag paper.',
    caption: 'Plate 00 — Impasto arch & sumi ink study',
  },
  about: {
    src: aboutArtImg,
    alt: 'Cut-paper and gouache collage on textured cream paper balancing matte olive, pale sage, raw stone, and a crisp charcoal half-circle.',
    caption: 'Studio collage — Cut paper & gouache',
  },
};

/**
 * Reusable bespoke artwork plates assigned to projects and GitHub repositories.
 */
export const PROJECT_ARTWORKS = [
  {
    src: solisArtImg,
    alt: 'Abstract botanical ink wash painting of translucent olive green petals with fine charcoal linework on deckle-edge cream paper.',
    medium: 'Ink wash & line study',
  },
  {
    src: casaArtImg,
    alt: 'Abstract architectural relief of textured cream limewash plaster and matte olive tonal planes sliced by warm sunlight.',
    medium: 'Plaster & light study',
  },
  {
    src: soraArtImg,
    alt: 'Sculptural bas-relief artwork in warm cream plaster with muted olive pigment sweep and curved incised charcoal lines.',
    medium: 'Carved plaster bas-relief',
  },
  {
    src: moraArtImg,
    alt: 'Modernist dry-brush block print on cream archival paper combining olive green, warm stone, and deep charcoal abstract shapes.',
    medium: 'Block print & dry brush',
  },
];

/**
 * Focus highlights shown directly below the hero section.
 */
export const FOCUS_PILLARS = [
  { value: 'Web Dev', label: 'HTML, CSS & JavaScript' },
  { value: 'App Dev', label: 'Kotlin & Java' },
  { value: 'Core Code', label: 'Python & C' },
  { value: 'Open Source', label: 'Shared on GitHub' },
];

export const MARQUEE_ITEMS = [
  'Web Development',
  'App Development',
  'UI/UX Design',
  'JavaScript & React',
  'Python & Kotlin',
  'Creative Coding',
];

/**
 * Editable fallback projects shown if GitHub repositories are unavailable.
 */
export const EDITABLE_PROJECTS: ProjectItem[] = [
  {
    id: 'aura-portfolio',
    title: 'AURA — Personal Studio Website',
    category: 'Web Development',
    year: '2027',
    image: PROJECT_ARTWORKS[0].src,
    imageAlt: PROJECT_ARTWORKS[0].alt,
    medium: PROJECT_ARTWORKS[0].medium,
    summary:
      'An editorial portfolio blending warm olive-and-cream aesthetics, bespoke abstract artwork, gentle scroll reveals, and modular React components.',
    details: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    repoUrl: 'https://github.com/sovanapal',
    sourceLabel: 'Featured build',
  },
];

/**
 * Editable creative focus areas (Services section).
 */
export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Web Development',
    summary:
      'Clean, responsive websites crafted with HTML, CSS, JavaScript, and React—structured to stay readable, accessible, and easy to evolve.',
    deliverables: [
      'Responsive mobile-first layouts',
      'Reusable React & TypeScript components',
      'Accessible markup & keyboard support',
      'Smooth, lightweight transitions',
    ],
  },
  {
    number: '02',
    title: 'App Development',
    summary:
      'Thoughtful mobile application development exploring Kotlin and Java with calm, human-friendly interface patterns.',
    deliverables: [
      'Clean screen flows & navigation',
      'Kotlin & Java foundations',
      'Minimal, legible mobile UI',
      'Iterative feature building',
    ],
  },
  {
    number: '03',
    title: 'Creative Coding & UI/UX',
    summary:
      'Editorial layouts with generous whitespace, cohesive typography, and expressive motion tailored to each creative idea.',
    deliverables: [
      'Bespoke aesthetic direction',
      'Typography & color palettes',
      'Subtle scroll-reveal choreography',
      'Interactive component states',
    ],
  },
  {
    number: '04',
    title: 'AI Tools & Open Source',
    summary:
      'Exploring practical ways to blend Python, C, and generative AI concepts into useful tools while sharing clean code openly.',
    deliverables: [
      'Prototype exploration with AI tools',
      'Readable, well-documented code',
      'Community-friendly GitHub structure',
      'Iterative creative problem solving',
    ],
  },
];

/**
 * Editable creative workflow (Process section).
 */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Explore & Frame',
    subtitle: 'Understand the idea',
    description:
      'I start by clarifying the core goal, audience, and mood—collecting visual references and keeping the problem simple.',
    output: 'Clear direction & rough outline',
  },
  {
    number: '02',
    title: 'Sketch & Design',
    subtitle: 'Shape the visual system',
    description:
      'Typography, color balance, spacing, and layout flow come together so the experience feels calm, distinctive, and intuitive.',
    output: 'Visual structure & UI concepts',
  },
  {
    number: '03',
    title: 'Code & Iterate',
    subtitle: 'Bring ideas to life',
    description:
      'I translate designs into clean, reusable code across web and app projects, refining micro-interactions as the build takes shape.',
    output: 'Responsive, interactive build',
  },
  {
    number: '04',
    title: 'Refine & Share',
    subtitle: 'Polish for real people',
    description:
      'Testing mobile layouts, motion comfort, and readability before publishing cleanly—often sharing lessons and source openly.',
    output: 'Polished live experience',
  },
];

/**
 * Contact & social profile settings.
 * Leave `threadsUrl` empty until you add your Threads profile link.
 */
export const CREATOR_CONTACT = {
  githubLabel: 'GitHub',
  githubUsername: 'sovanapal',
  githubUrl: 'https://github.com/sovanapal',
  email: 'sovanapal55@gmail.com',
  emailHref: 'mailto:sovanapal55@gmail.com',
  threadsLabel: 'Threads',
  threadsHandle: 'universal_rays_111',
  threadsUrl: 'https://www.threads.net/@universal_rays_111',
};
