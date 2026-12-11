export type ThreeViewMode = 'studio' | 'code' | 'website';

export interface SceneModeTargets {
  explodeFactor: number;
  cameraAzimuth: number;
  cameraElevation: number;
  cameraRadius: number;
  lookAtX: number;
  lookAtY: number;
  packetSpeed: number;
  label: string;
  caption: string;
}

export const THREE_VIEW_MODES: Record<ThreeViewMode, SceneModeTargets> = {
  studio: {
    explodeFactor: 0,
    cameraAzimuth: 0.22,
    cameraElevation: 0.26,
    cameraRadius: 7.4,
    lookAtX: 0,
    lookAtY: 1.05,
    packetSpeed: 0.32,
    label: 'Full Stack View',
    caption: 'Full Stack Development · Built Code → Python/Django API & DB → Live Website',
  },
  code: {
    explodeFactor: 0.3,
    cameraAzimuth: -0.44,
    cameraElevation: 0.2,
    cameraRadius: 5.7,
    lookAtX: -0.95,
    lookAtY: 1.02,
    packetSpeed: 0.44,
    label: 'Built Code',
    caption: 'Source Code Layer · Django REST API Views, JWT RBAC & React.js Components',
  },
  website: {
    explodeFactor: 0.85,
    cameraAzimuth: 0.44,
    cameraElevation: 0.19,
    cameraRadius: 5.8,
    lookAtX: 0.85,
    lookAtY: 1.15,
    packetSpeed: 0.56,
    label: 'Live Website',
    caption: 'Rendered Website UI · Responsive Frontend Powered by Connected Backend & Database',
  },
};

export interface WorkstationOffsets {
  codeX: number;
  codeY: number;
  websiteX: number;
  websiteY: number;
  serverY: number;
  dbY: number;
}

export function computeWorkstationOffsets(explodeFactor: number): WorkstationOffsets {
  const t = Math.max(0, Math.min(1, explodeFactor));
  return {
    codeX: -1.42 - t * 0.28,
    codeY: 0.24 + t * 0.16,
    websiteX: 1.18 + t * 0.28,
    websiteY: 0.24 + t * 0.22,
    serverY: 0.34 + t * 0.46,
    dbY: 0.3 + t * 0.28,
  };
}

export function computePacketProgress(
  index: number,
  total: number,
  elapsed: number,
  speed: number
): number {
  const safeTotal = Math.max(1, total);
  const raw = (index / safeTotal + elapsed * speed) % 1;
  return raw < 0 ? raw + 1 : raw;
}
