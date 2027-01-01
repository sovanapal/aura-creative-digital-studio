export enum DiscoveryCategory {
  AI_GENERATIVE = 'AI_GENERATIVE',
  OPEN_SOURCE = 'OPEN_SOURCE',
  WEB_DEVELOPMENT = 'WEB_DEVELOPMENT',
  CREATIVE_TECHNOLOGY = 'CREATIVE_TECHNOLOGY',
  DEVELOPER_TOOLS = 'DEVELOPER_TOOLS',
}

export interface CategoryMeta {
  id: DiscoveryCategory;
  displayName: string;
  shortDescription: string;
}

export const CATEGORY_META: CategoryMeta[] = [
  {
    id: DiscoveryCategory.AI_GENERATIVE,
    displayName: 'AI & Generative AI',
    shortDescription: 'Local inference, generative models, and evaluation tooling',
  },
  {
    id: DiscoveryCategory.OPEN_SOURCE,
    displayName: 'Open Source',
    shortDescription: 'Community-maintained libraries, kernels, and standards',
  },
  {
    id: DiscoveryCategory.WEB_DEVELOPMENT,
    displayName: 'Web Development',
    shortDescription: 'Modern web frameworks, runtimes, and frontend architecture',
  },
  {
    id: DiscoveryCategory.CREATIVE_TECHNOLOGY,
    displayName: 'Creative Technology',
    shortDescription: 'Shaders, generative media, audio synthesis, and spatial graphics',
  },
  {
    id: DiscoveryCategory.DEVELOPER_TOOLS,
    displayName: 'Developer Tools',
    shortDescription: 'Fast compilers, terminals, editors, and workflow utilities',
  },
];

export const CATEGORY_LABEL_MAP: Record<DiscoveryCategory, string> = {
  [DiscoveryCategory.AI_GENERATIVE]: 'AI & Generative AI',
  [DiscoveryCategory.OPEN_SOURCE]: 'Open Source',
  [DiscoveryCategory.WEB_DEVELOPMENT]: 'Web Development',
  [DiscoveryCategory.CREATIVE_TECHNOLOGY]: 'Creative Technology',
  [DiscoveryCategory.DEVELOPER_TOOLS]: 'Developer Tools',
};

export interface DiscoveryProject {
  id: string;
  title: string;
  tagline: string;
  category: DiscoveryCategory;
  description: string;
  maintainer: string;
  license: string;
  repositoryUrl: string;
  websiteUrl: string;
  techStack: string[];
  highlights: string[];
  isBookmarked: boolean;
  isFeatured?: boolean;
  isUserCreated?: boolean;
  imageUrl?: string;
  createdAt: number;
  updatedAt: number;
}

export enum SortOrder {
  NEWEST = 'NEWEST',
  TITLE = 'TITLE',
  BOOKMARKED_FIRST = 'BOOKMARKED_FIRST',
}

export enum ThemePreference {
  SYSTEM = 'SYSTEM',
  LIGHT = 'LIGHT',
  DARK = 'DARK',
}

export type AppTab =
  | 'home'
  | 'categories'
  | 'search'
  | 'bookmarks'
  | 'gmail'
  | 'code'
  | 'settings';
