// Maling Ayam light: malam gang (golden sky + blue-night MOOD 0.78, readable),
// fajar hangat ending s8 (day, MOOD 0.25). Premium Light FULL (REMOTION_LOOK=full).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden'], [39.82, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => (f / 30 < 39.82 ? 0.78 : 0.25);
export const CAPTION = 'sunpeb';
