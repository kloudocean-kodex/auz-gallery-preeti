import type { ImageMetadata } from 'astro';
import cremorne01 from '../assets/recent-portfolio/cremorne-01.webp';
import cremorne02 from '../assets/recent-portfolio/cremorne-02.webp';
import cremorne03 from '../assets/recent-portfolio/cremorne-03.webp';
import cremorne04 from '../assets/recent-portfolio/cremorne-04.webp';
import melbourneCbd01 from '../assets/recent-portfolio/melbourne-cbd-01.webp';
import melbourneCbd02 from '../assets/recent-portfolio/melbourne-cbd-02.webp';
import melbourneCbd03 from '../assets/recent-portfolio/melbourne-cbd-03.webp';
import melbourneCbd04 from '../assets/recent-portfolio/melbourne-cbd-04.webp';
import hiddenValley from '../assets/drone/drone-hidden-valley-callout.webp';
import meadow01 from '../assets/drone/drone-meadow-01.webp';
import meadow03 from '../assets/drone/drone-meadow-03.webp';
import houseBoundary from '../assets/drone/aerial-house-boundary.webp';
import landBoundary from '../assets/drone/aerial-land-boundary-1372.webp';
import glenroy from '../assets/drone/aerial-glenroy-callouts.webp';
import development from '../assets/drone/aerial-residential-development.webp';
import reservoirPlan from '../assets/floor-plans/reservoir-fp-01.webp';
import wollertPlan from '../assets/floor-plans/floorplan-3d-colour-wollert.webp';
import pair2Before from '../assets/digital-declutter-cropped/pair2-before.webp';
import pair2After from '../assets/digital-declutter-cropped/pair2-after.webp';
import pair3Before from '../assets/digital-declutter-cropped/pair3-before.webp';
import pair3After from '../assets/digital-declutter-cropped/pair3-after.webp';
import pair1Before from '../assets/digital-declutter-cropped/pair1-before.webp';
import pair1After from '../assets/digital-declutter-cropped/pair1-after.webp';
import pair4Before from '../assets/digital-declutter-cropped/pair4-before.webp';
import pair4After from '../assets/digital-declutter-cropped/pair4-after.webp';

export type PortfolioCategory = 'photography' | 'drone' | 'floor-plans' | 'digital-declutter';

export interface PortfolioImage {
  id: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  category: PortfolioCategory;
  suburb?: string;
  contain?: boolean;
  fullSize?: boolean;
  maxCssWidth?: number;
}

export const images = {
  cremorne01: {
    id: 'cremorne-01',
    src: cremorne01,
    alt: 'Victorian terrace in Cremorne photographed as a digital dusk enhancement, with a red front door and iron fence.',
    caption: 'Victorian terrace · Cremorne — digital dusk enhancement',
    category: 'photography' as const,
    suburb: 'Cremorne',
  },
  cremorne02: {
    id: 'cremorne-02',
    src: cremorne02,
    alt: 'Daylight photograph of a Victorian terrace in Cremorne, with a white facade, red front door and iron fence.',
    caption: 'Victorian terrace · Cremorne',
    category: 'photography' as const,
    suburb: 'Cremorne',
  },
  cremorne03: {
    id: 'cremorne-03',
    src: cremorne03,
    alt: 'Interior hallway in a Cremorne terrace, with timber floors, white walls and a red front door in the foreground.',
    caption: 'Hallway · Cremorne',
    category: 'photography' as const,
    suburb: 'Cremorne',
  },
  cremorne04: {
    id: 'cremorne-04',
    src: cremorne04,
    alt: 'Bedroom in a Cremorne terrace, with a striped bed, leather armchair and street-facing window.',
    caption: 'Bedroom · Cremorne',
    category: 'photography' as const,
    suburb: 'Cremorne',
  },
  melbourneCbd01: {
    id: 'melbourne-cbd-01',
    src: melbourneCbd01,
    alt: 'Apartment bedroom in Melbourne CBD, with a city view through a tall window and a desk beside the bed.',
    caption: 'Bedroom · Melbourne CBD',
    category: 'photography' as const,
    suburb: 'Melbourne CBD',
  },
  melbourneCbd02: {
    id: 'melbourne-cbd-02',
    src: melbourneCbd02,
    alt: 'Apartment bedroom in Melbourne CBD, with white bedding, mirrored wardrobe doors and an ensuite beyond.',
    caption: 'Bedroom · Melbourne CBD',
    category: 'photography' as const,
    suburb: 'Melbourne CBD',
  },
  melbourneCbd03: {
    id: 'melbourne-cbd-03',
    src: melbourneCbd03,
    alt: 'Apartment bedroom in Melbourne CBD, with balcony doors opening to a city view.',
    caption: 'Bedroom · Melbourne CBD',
    category: 'photography' as const,
    suburb: 'Melbourne CBD',
  },
  melbourneCbd04: {
    id: 'melbourne-cbd-04',
    src: melbourneCbd04,
    alt: 'Bright living and dining area in a Melbourne CBD apartment, with timber floors, a pale sofa and a glass coffee table.',
    caption: 'Living and dining · Melbourne CBD',
    category: 'photography' as const,
    suburb: 'Melbourne CBD',
  },
  hiddenValley: {
    id: 'hidden-valley',
    src: hiddenValley,
    alt: 'Aerial photograph of Hidden Valley with landmark callouts and a highlighted parcel of land.',
    caption: 'Aerial landmark callouts · Hidden Valley',
    category: 'drone' as const,
    suburb: 'Hidden Valley',
    contain: true,
    fullSize: true,
  },
  meadow01: {
    id: 'meadow-01',
    src: meadow01,
    alt: 'Top-down aerial photograph of a Meadow Heights lot with boundary lines and approximate dimensions.',
    caption: 'Land boundaries · Meadow Heights',
    category: 'drone' as const,
    suburb: 'Meadow Heights',
    contain: true,
    fullSize: true,
  },
  meadow03: {
    id: 'meadow-03',
    src: meadow03,
    alt: 'Aerial photograph of Meadow Heights with neighbourhood landmark callouts and an inset property view.',
    caption: 'Aerial landmark callouts · Meadow Heights',
    category: 'drone' as const,
    suburb: 'Meadow Heights',
    contain: true,
    fullSize: true,
  },
  houseBoundary: {
    id: 'house-boundary',
    src: houseBoundary,
    alt: 'Aerial photograph of a residential house with a boundary overlay around the lot.',
    caption: 'Residential boundary overlay',
    category: 'drone' as const,
    contain: true,
    fullSize: true,
  },
  landBoundary: {
    id: 'land-boundary',
    src: landBoundary,
    alt: 'Aerial photograph of vacant land with a boundary overlay and approximate dimensions.',
    caption: 'Aerial land boundary overlay',
    category: 'drone' as const,
    contain: true,
    fullSize: true,
  },
  glenroy: {
    id: 'glenroy',
    src: glenroy,
    alt: 'Aerial photograph of Glenroy with landmark callouts and a highlighted residential property.',
    caption: 'Aerial landmark callouts · Glenroy',
    category: 'drone' as const,
    suburb: 'Glenroy',
    contain: true,
    fullSize: true,
  },
  development: {
    id: 'development',
    src: development,
    alt: 'Aerial photograph of a residential development beside open land and a tree-lined road.',
    caption: 'Residential development aerial',
    category: 'drone' as const,
    contain: true,
  },
  reservoirPlan: {
    id: 'reservoir-plan',
    src: reservoirPlan,
    alt: '2D floor plan and site plan for a residence in Reservoir, showing rooms, garage and site layout.',
    caption: 'Floor plan and site plan · Reservoir',
    category: 'floor-plans' as const,
    suburb: 'Reservoir',
    contain: true,
    fullSize: true,
  },
  wollertPlan: {
    id: 'wollert-plan',
    src: wollertPlan,
    alt: '3D colour floor plan of a home in Wollert, showing furnished rooms, garage and outdoor deck.',
    caption: '3D colour floor plan · Wollert',
    category: 'floor-plans' as const,
    suburb: 'Wollert',
    contain: true,
    fullSize: true,
  },
  pair2Before: {
    id: 'pair2-before',
    src: pair2Before,
    alt: 'Living room before digital declutter, with a sofa, television unit, coffee table and bean bag.',
    caption: 'Before',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
  pair2After: {
    id: 'pair2-after',
    src: pair2After,
    alt: 'The same living room after digital declutter, with furniture removed and the tiled floor left clear.',
    caption: 'After',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
  pair3Before: {
    id: 'pair3-before',
    src: pair3Before,
    alt: 'Dining or living area before digital declutter, with a glass table and upholstered chairs.',
    caption: 'Before',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
  pair3After: {
    id: 'pair3-after',
    src: pair3After,
    alt: 'The same dining or living area after digital declutter, with furniture removed.',
    caption: 'After',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
  pair1Before: {
    id: 'pair1-before',
    src: pair1Before,
    alt: 'Bedroom before digital declutter, with a mattress, bedside table and chest of drawers.',
    caption: 'Before',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
  pair1After: {
    id: 'pair1-after',
    src: pair1After,
    alt: 'The same bedroom after digital declutter, with furniture removed.',
    caption: 'After',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
  pair4Before: {
    id: 'pair4-before',
    src: pair4Before,
    alt: 'Room with a desk before digital declutter, showing a desk, chairs and a massage chair.',
    caption: 'Before',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
  pair4After: {
    id: 'pair4-after',
    src: pair4After,
    alt: 'The same room after digital declutter, with furniture removed.',
    caption: 'After',
    category: 'digital-declutter' as const,
    maxCssWidth: 440,
  },
} satisfies Record<string, PortfolioImage>;

export const declutterPairs = [
  { id: 'pair-2', room: 'Living room', before: images.pair2Before, after: images.pair2After },
  { id: 'pair-3', room: 'Dining or living area', before: images.pair3Before, after: images.pair3After },
  { id: 'pair-1', room: 'Bedroom', before: images.pair1Before, after: images.pair1After },
  { id: 'pair-4', room: 'Room with a desk', before: images.pair4Before, after: images.pair4After },
] as const;

export const portfolioItems: PortfolioImage[] = [
  images.cremorne02,
  images.cremorne01,
  images.cremorne03,
  images.cremorne04,
  images.melbourneCbd04,
  images.melbourneCbd01,
  images.melbourneCbd02,
  images.melbourneCbd03,
  images.hiddenValley,
  images.meadow01,
  images.meadow03,
  images.houseBoundary,
  images.landBoundary,
  images.glenroy,
  images.development,
  images.reservoirPlan,
  images.wollertPlan,
  images.pair2Before,
  images.pair2After,
];
