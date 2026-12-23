import {kampungSolids} from '../../engine/kits/kampung/kampung';
type Box = [number, number, number, number, number, number, string];
const SET: Box[] = [
  [-4.1, -0.3, 0, 3.2, 1.6, 3.7, 'warung bu rt'],
  [2.55, 4.45, 2.2, 2.8, 2.95, 4.85, 'pos ronda atap'],
  [-4.9, -3.7, 0, 1.25, 4.2, 5.4, 'kandang ayam'],
  [3.25, 5.85, 1.0, 0.95, 5.82, 5.98, 'pagar bambu'],
];
export const SOLIDS: Box[] = [...kampungSolids(), ...SET];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 's11', kind: 'CROP', why: 'cheek at frame edge 2f on the cut into s2 (f194), invisible in motion'},
  {key: 's40', kind: 'CROP', why: 'cheek at frame edge 1f on the cut into s5 (f578), invisible in motion'},
  {key: 's61', kind: 'CROP', why: 'cheek at frame edge 2f on the cut into s8 (f1044), invisible in motion'},
];
