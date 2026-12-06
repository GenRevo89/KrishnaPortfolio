export type QualityTier = 'ultra' | 'high' | 'balanced';

export interface SpatialWaypoint {
  id: string;
  path: string;
  label: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
  secondaryAccent: string;
  fogTint: string;
  position: [number, number, number];
  cameraOffset: [number, number, number];
  lookOffset: [number, number, number];
}

export const SPATIAL_WAYPOINTS: SpatialWaypoint[] = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    title: 'Informational Substrate',
    subtitle: 'Origin Node · Edge of Chaos',
    icon: '◈',
    accent: '#3DD8B0',
    secondaryAccent: '#0EA5E9',
    fogTint: '#050809',
    position: [0, 0, 0],
    cameraOffset: [0, 7.5, 29],
    lookOffset: [0, 2.8, 0],
  },
  {
    id: 'research',
    path: '/research',
    label: 'Research',
    title: 'Phase Transition Singularity',
    subtitle: 'Theory of Intentionality · DPF',
    icon: '◇',
    accent: '#3DD8B0',
    secondaryAccent: '#22D3EE',
    fogTint: '#04090B',
    position: [-34, 2.2, -98],
    cameraOffset: [4, 8.2, 28],
    lookOffset: [0, 3.2, 0],
  },
  {
    id: 'ventures',
    path: '/ventures',
    label: 'Ventures',
    title: 'Venture Constellation',
    subtitle: 'BasaltHQ · TUC · Imursi',
    icon: '△',
    accent: '#8B5CF6',
    secondaryAccent: '#3DD8B0',
    fogTint: '#07050C',
    position: [36, 3.4, -198],
    cameraOffset: [-4, 8.5, 29],
    lookOffset: [0, 3.4, 0],
  },
  {
    id: 'publications',
    path: '/publications',
    label: 'Publications',
    title: 'Codex Spire',
    subtitle: '24 Books · Novels · Epics · engrXiv',
    icon: '▢',
    accent: '#F59E0B',
    secondaryAccent: '#F97316',
    fogTint: '#0A0704',
    position: [-36, 2.6, -298],
    cameraOffset: [4, 8.0, 28],
    lookOffset: [0, 3.2, 0],
  },
  {
    id: 'builds',
    path: '/builds',
    label: 'Builds',
    title: 'Cymatic Resonance Array',
    subtitle: 'Ethomics · PiVR · Reservoir',
    icon: '⬡',
    accent: '#EC4899',
    secondaryAccent: '#F59E0B',
    fogTint: '#0B0509',
    position: [34, 2.0, -398],
    cameraOffset: [-4, 8.2, 28],
    lookOffset: [0, 3.0, 0],
  },
  {
    id: 'design',
    path: '/design',
    label: 'Design',
    title: 'Prismatic Lens',
    subtitle: 'Graphic · Interior · Film · 3D',
    icon: '○',
    accent: '#0EA5E9',
    secondaryAccent: '#8B5CF6',
    fogTint: '#04070C',
    position: [-32, 3.0, -498],
    cameraOffset: [4, 8.0, 28],
    lookOffset: [0, 3.2, 0],
  },
  {
    id: 'about',
    path: '/about',
    label: 'About',
    title: 'Synthesis Horizon',
    subtitle: 'Biochemistry × Humanities',
    icon: '◎',
    accent: '#F5A623',
    secondaryAccent: '#EF4444',
    fogTint: '#090605',
    position: [0, 2.4, -592],
    cameraOffset: [0, 8.0, 30],
    lookOffset: [0, 3.0, 0],
  },
];

export const QUALITY_PRESETS: Record<
  QualityTier,
  {
    gridSize: number;
    spacing: number;
    maxDrops: number;
    sparkleCount: number;
    wireSegments: number;
    maxDpr: number;
  }
> = {
  ultra: {
    gridSize: 132,
    spacing: 0.72,
    maxDrops: 120,
    sparkleCount: 160,
    wireSegments: 72,
    maxDpr: 2,
  },
  high: {
    gridSize: 96,
    spacing: 0.92,
    maxDrops: 85,
    sparkleCount: 100,
    wireSegments: 52,
    maxDpr: 1.75,
  },
  balanced: {
    gridSize: 64,
    spacing: 1.25,
    maxDrops: 50,
    sparkleCount: 55,
    wireSegments: 36,
    maxDpr: 1.4,
  },
};

export function normalizePathname(pathname: string | null): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function getWaypointByPath(pathname: string | null): SpatialWaypoint {
  const normalized = normalizePathname(pathname);
  return SPATIAL_WAYPOINTS.find((w) => w.path === normalized) ?? SPATIAL_WAYPOINTS[0];
}

export function getWaypointIndex(pathname: string | null): number {
  const normalized = normalizePathname(pathname);
  const idx = SPATIAL_WAYPOINTS.findIndex((w) => w.path === normalized);
  return idx >= 0 ? idx : 0;
}
