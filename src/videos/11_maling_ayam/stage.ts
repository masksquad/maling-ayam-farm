// Maling Ayam staging (engine Kontrakan: Animated Shorts Kit v2 merged, Premium Light Full).
// LOCK: warung Bu RT KIRI (x -4.1..-0.3, depan z 3.7), kandang ayam kiri-depan x -4.3 z 4.8,
// pos ronda KANAN x 3.5 z 3.9, pagar bambu kanan-depan x 2.6..5.2 z 5.9 (nyangkut di sini,
// BUKAN di pos), gang warga z 5.0-7.6. Cast kit: maling=youngman (boater miring),
// satpam=cop, Pak RT=haji (peci+sarung), Bu RT=emak1, guru/mentor=preacher (fedora hitam,
// siluet beda jelas), warga=tukangbecak+emak3. Enam ekspresi Linda: panik shock,
// ngantuk closed, santai grin HP, kaget shock, teriak rage, bangga proud.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const sm = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const go = (lf: number, a: number, b: number, A: [number, number], B: [number, number], y = 0) => {
  const k = sm((lf - a) / (b - a));
  return {p: [A[0] + (B[0] - A[0]) * k, y, A[1] + (B[1] - A[1]) * k] as V3, moving: lf > a && lf < b};
};
const POS: V3 = [3.5, 1.1, 4.2];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], extra: string[] = [];
  switch (s.name) {
    case 's1': // hook: ketangkap basah senter Pak RT, ayam kabur foreground
      extra.push('malam', 'ayam', 'senter');
      P.push({who: 'youngman', p: [-1.55, 0, 5.75], act: 'cheer', expr: 'shock', seed: 14, sweat: true});
      P.push({who: 'haji', p: [0.15, 0, 5.5], act: 'point', expr: 'angry', seed: 13, gaze: [-1.55, 1.2, 5.75]});
      P.push({who: 'emak1', p: [-3.05, 0, 6.25], act: 'idle', expr: 'shock', seed: 3, gaze: 'cam', look: 0, turn: 0});
      P.push({who: 'tukangbecak', p: [1.35, 0, 6.5], act: 'cross', expr: 'surprised', seed: 24});
      break;
    case 's2': // hukuman 7 malam, warga ngakak
      extra.push('malam', 'hukuman');
      P.push({who: 'youngman', p: [1.95, 0, 5.6], act: 'slump', expr: 'tired', seed: 14});
      P.push({who: 'haji', p: [0.65, 0, 5.5], act: 'point', expr: 'proud', seed: 13, gaze: POS});
      P.push({who: 'emak1', p: [3.05, 0, 6.15], act: 'cheer', expr: 'happy', seed: 3, gaze: 'cam', look: 0, turn: 0});
      P.push({who: 'tukangbecak', p: [-0.55, 0, 6.45], act: 'bounce', expr: 'happy', seed: 24});
      P.push({who: 'emak3', p: [-1.55, 0, 6.35], act: 'cheer', expr: 'grin', seed: 5, gaze: 'cam', look: 0, turn: 0});
      break;
    case 's3': // malam 1 tidur ngorok di pos, malam 2 santai main HP
      extra.push('malam', lf < 68 ? 'tidur' : 'hp');
      P.push({who: 'youngman', p: [3.5, 0.2, 4.42], sit: true, seed: 14,
        ...seq(lf, [[0, 'tired', 'closed'], [68, 'think', 'grin']])});
      break;
    case 's4': { // malam 3: guru nyongkel warung, maling kaget dengar congkel
      extra.push('malam', 'congkel');
      const g = go(lf, 0, 40, [-2.95, 5.65], [-2.5, 4.95]);
      P.push({who: 'preacher', p: g.p, act: lf < 40 ? 'walk' : 'pull', expr: 'smirk', seed: 51, gaze: [-2.2, 1.1, 3.9]});
      P.push({who: 'emak1', p: [-0.95, 0, 5.65], ...seq(lf, [[0, 'idle', 'tired'], [70, 'cheer', 'shock']]), seed: 3, gaze: 'cam', look: 0, turn: 0});
      P.push({who: 'youngman', p: [3.5, lf < 70 ? 0.2 : 0, 4.42], sit: lf < 70, seed: 14,
        ...(lf < 70 ? {act: 'tired' as const, expr: 'closed' as const} : seq(lf, [[70, 'cheer', 'shock']]))});
      break; }
    case 's5': { // mukul kentongan teriak, guru kabur nyangkut PAGAR
      extra.push('malam', 'kentongan');
      const m = go(lf, 105, 150, [3.15, 5.25], [1.05, 6.25]);
      P.push({who: 'youngman', p: m.p, seed: 14, pace: 2.1,
        ...(lf < 105 ? seq(lf, [[0, 'cheer', 'rage'], [55, 'cheer', 'shock']]) : {act: 'walk' as const, expr: 'shock' as const})});
      const run = go(lf, 118, 158, [-2.5, 4.95], [4.35, 5.8]);
      const stuck = lf >= 158;
      P.push({who: 'preacher', p: stuck ? [4.35, 0.36, 5.9] : run.p, seed: 51, pace: 2.7,
        act: stuck ? 'cheer' : 'walk', expr: stuck ? 'shock' : 'surprised', sweat: stuck, sit: stuck, turn: stuck ? 0.55 : 0});
      P.push({who: 'emak1', p: [-1.7, 0, 6.3], act: 'cheer', expr: 'happy', seed: 3, gaze: 'cam', look: 0, turn: 0});
      if (stuck) extra.push('nyangkut');
      break; }
    case 's6': // twist: gurunya sendiri, masih nyangkut pagar
      extra.push('malam', 'twist', 'nyangkut');
      P.push({who: 'preacher', p: [4.35, 0.36, 5.9], act: 'slump', expr: 'sad', seed: 51, sit: true, turn: 0.55});
      P.push({who: 'youngman', p: [2.25, 0, 5.7], ...seq(lf, [[0, 'cheer', 'shock'], [60, 'point', 'surprised']]), seed: 14});
      P.push({who: 'haji', p: [1.0, 0, 6.05], act: 'idle', expr: 'shock', seed: 13});
      P.push({who: 'emak1', p: [0.0, 0, 6.7], act: 'idle', expr: 'surprised', seed: 3, gaze: 'cam', look: 0, turn: 0});
      break;
    case 's7': // gue udah pensiun, sekarang gue yang jaga (bangga)
      extra.push('malam', 'pensiun');
      P.push({who: 'youngman', p: [1.7, 0, 5.7], act: 'proud', expr: 'proud', seed: 14, gaze: 'cam'});
      P.push({who: 'preacher', p: [2.95, 0, 5.95], ...seq(lf, [[0, 'slump', 'sad'], [45, 'idle', 'happy']]), seed: 51});
      P.push({who: 'haji', p: [0.8, 0, 6.1], act: 'wave', expr: 'happy', seed: 13});
      break;
    case 's8': // naik jabatan satpam: rompi/cop + senter, ayam aman, fajar
      extra.push('rame', 'ayam2', 'satpam');
      P.push({who: 'cop', p: [0.4, 0, 5.7], act: 'wave', expr: 'grin', seed: 14, gaze: 'cam'});
      P.push({who: 'haji', p: [-1.15, 0, 6.0], act: 'wave', expr: 'happy', seed: 13});
      P.push({who: 'emak1', p: [1.85, 0, 6.15], act: 'cheer', expr: 'happy', seed: 3, gaze: 'cam', look: 0, turn: 0});
      P.push({who: 'tukangbecak', p: [2.95, 0, 6.65], act: 'bounce', expr: 'happy', seed: 24});
      P.push({who: 'emak3', p: [-2.25, 0, 6.65], act: 'cheer', expr: 'happy', seed: 5, gaze: 'cam', look: 0, turn: 0});
      P.push({who: 'preacher', p: [3.6, 0, 5.95], act: 'wave', expr: 'happy', seed: 51});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0};
}
