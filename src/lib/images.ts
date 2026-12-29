import type { ImageMetadata } from 'astro';

const WIDTHS = [320, 480, 640, 800, 1024, 1440, 1920] as const;

export function candidateWidths(sourceWidth: number): number[] {
  const widths: number[] = WIDTHS.filter((width) => width <= sourceWidth);
  if (!widths.includes(sourceWidth) && sourceWidth < 1920) {
    widths.push(sourceWidth);
  }
  return widths.length ? widths : [sourceWidth];
}

export function intrinsicMax(image: ImageMetadata, cap?: number): string {
  const limit = cap ? Math.min(image.width, cap) : image.width;
  return `min(100%, ${limit}px)`;
}
