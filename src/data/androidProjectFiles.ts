export interface AndroidProjectFile {
  path: string;
  fileName: string;
  group: string;
  language: string;
  content: string;
}

const rawModules = import.meta.glob<string>('/TechDiscoveryHub-Android/**/*', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function detectGroup(relativePath: string): string {
  if (relativePath.includes('/domain/')) return 'Domain Layer';
  if (relativePath.includes('/data/')) return 'Data & Room';
  if (relativePath.includes('/di/')) return 'Dependency Injection';
  if (relativePath.includes('/ui/theme/')) return 'Theme (Material 3)';
  if (relativePath.includes('/ui/navigation/')) return 'Navigation';
  if (relativePath.includes('/ui/components/')) return 'Reusable Components';
  if (relativePath.includes('/ui/screens/')) return 'Compose Screens';
  if (relativePath.includes('/src/test/')) return 'Unit Tests';
  if (relativePath.includes('/res/') || relativePath.endsWith('AndroidManifest.xml')) {
    return 'Manifest & Resources';
  }
  if (relativePath.endsWith('.kt')) return 'App Entry';
  return 'Gradle & Project';
}

function detectLanguage(path: string): string {
  if (path.endsWith('.kt') || path.endsWith('.kts')) return 'Kotlin';
  if (path.endsWith('.xml')) return 'XML';
  if (path.endsWith('.toml')) return 'TOML';
  if (path.endsWith('.md')) return 'Markdown';
  if (path.endsWith('.pro') || path.endsWith('.properties')) return 'Config';
  return 'Text';
}

const GROUP_ORDER = [
  'Gradle & Project',
  'Manifest & Resources',
  'App Entry',
  'Dependency Injection',
  'Domain Layer',
  'Data & Room',
  'Theme (Material 3)',
  'Navigation',
  'Reusable Components',
  'Compose Screens',
  'Unit Tests',
];

export const ANDROID_PROJECT_FILES: AndroidProjectFile[] = Object.entries(rawModules)
  .map(([fullPath, content]) => {
    const relativePath = fullPath.replace(/^\/TechDiscoveryHub-Android\//, '');
    const segments = relativePath.split('/');
    return {
      path: relativePath,
      fileName: segments[segments.length - 1],
      group: detectGroup(relativePath),
      language: detectLanguage(relativePath),
      content: typeof content === 'string' ? content : String(content),
    };
  })
  .sort((a, b) => {
    const groupDiff = GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group);
    if (groupDiff !== 0) return groupDiff;
    return a.path.localeCompare(b.path);
  });

export const ANDROID_PROJECT_GROUPS: string[] = GROUP_ORDER.filter((group) =>
  ANDROID_PROJECT_FILES.some((file) => file.group === group)
);
