import type { Operation } from './operations-gallery';

export const profileChapters = [
  { id: 'overview', images: ['cover', 'gateway'] },
  { id: 'advantages', images: [] },
  { id: 'regional-network', images: [] },
  { id: 'border-network', images: [] },
  { id: 'full-truckload', images: ['fleet'] },
  { id: 'consolidation', images: [] },
  { id: 'field-operations', images: ['border', 'lifting'] },
  { id: 'fleet', images: ['tractor'] },
  { id: 'project-cargo', images: ['oversized', 'heavy'] },
  { id: 'warehousing', images: ['warehouse'] },
  { id: 'multimodal', images: [] },
  { id: 'monitoring', images: ['monitoring'] },
  { id: 'safety', images: ['security'] },
  { id: 'industries', images: [] },
  { id: 'shipment-process', images: [] },
  { id: 'packing', images: ['dispatch'] },
] as const satisfies readonly { id: string; images: readonly Operation[] }[];

export const profileNavigation = ['overview', 'regional-network', 'full-truckload', 'fleet', 'monitoring', 'shipment-process'] as const;

type ChapterKey = typeof profileChapters[number]['id'];

export type ProfileContent = {
  navigation: string;
  navigationLabels: Record<typeof profileNavigation[number], string>;
  contactTitle: string;
  chapters: Record<ChapterKey, {
    title: string;
    intro: string;
    facts?: readonly (readonly [label: string, detail: string])[];
    steps?: readonly string[];
    note?: string;
  }>;
};
