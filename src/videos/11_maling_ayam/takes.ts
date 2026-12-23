// Maling Ayam camera: FS/MS dekat (tokoh besar, tanah tidak mendominasi),
// travel on the word, push-in default. Az 0 = camera +z looking -z.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  warung: [[-2.2, 1.6, 3.6], [2.0, 1.7, 0.5]],
  papanwarung: [[-1.88, 2.5, 4.12], [1.15, 0.39, 0.1]],
  pos: [[3.5, 2.0, 4.55], [0.7, 0.25, 0.1]],
  pagar: [[4.35, 0.75, 5.9], [1.3, 0.5, 0.15]],
  kandang: [[-4.3, 0.65, 4.8], [0.7, 0.65, 0.6]],
  hukuman: [[2.15, 2.2, 4.6], [0.95, 0.32, 0.1]],
};
export const TAKES: Take[] = [
  {name: 's1', why: 'hook ketangkap basah, ayam foreground', keys: [
    K(R.s1, ['youngman', 'haji'], 'MS', -8, 5, 40, {push: 1.06}),
    K(T('s1', 'ketangkap'), ['youngman', 'haji'], 'MS', 0, 5, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.0})]},
  {name: 's2', why: 'hukuman 7 malam warga ngakak', keys: [
    K(R.s2, ['haji', 'youngman', 'emak1'], 'CU', 6, 3.5, 36, {push: 1.08}),
    K(T('s2', 'jagain'), ['youngman', 'prop:hukuman'], 'MS', -10, 3.5, 34, {move: 'pan', lead: 0.3, dur: 0.9, push: 1.1})]},
  {name: 's3', why: 'tidur di pos lalu main HP close', keys: [
    K(R.s3, ['youngman', 'prop:pos'], 'MS', -8, 5, 40, {push: 1.1}),
    K(T('s3', 'kedua'), ['youngman'], 'MS', 8, 4, 38, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.1})]},
  {name: 's4', why: 'congkel warung Premium close, pan ke maling kaget', keys: [
    K(R.s4, ['preacher', 'emak1'], 'FS', -4, 4, 42, {push: 1.06, sx: 0.1}),
    K(T('s4', 'congkel'), ['youngman', 'prop:pos'], 'MS', 0, 5, 40, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.0})]},
  {name: 's5', why: 'kentongan teriak, kejar nyangkut pagar', keys: [
    K(R.s5, ['youngman', 'prop:pos'], 'FS', 0, 6, 42, {push: 1.08}),
    K(T('s5', 'kabur'), ['preacher', 'youngman'], 'FS', 8, 6, 42, {move: 'pan', lead: 0.3, dur: 1.1, push: 1.05}),
    K(T('s5', 'nyangkut'), ['preacher'], 'MS', 28, 5, 38, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05})]},
  {name: 's6', why: 'twist gurunya sendiri di pagar', keys: [
    K(R.s6, ['preacher', 'youngman'], 'MS', 26, 5, 38, {push: 1.06}),
    K(T('s6', 'ngajarin'), ['youngman', 'preacher'], 'MS', 18, 5, 38, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 's7', why: 'gue udah pensiun close bangga', keys: [
    K(R.s7, ['youngman', 'preacher'], 'MS', 10, 5, 40, {push: 1.06}),
    K(T('s7', 'pensiun'), ['youngman', 'preacher'], 'MS', 14, 4, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 's8', why: 'satpam fajar ayam aman ending', keys: [
    K(R.s8, ['cop', 'emak1'], 'CU', 0, 3, 36, {push: 1.08}),
    K(T('s8', 'satpam'), ['cop', 'haji'], 'CU', -6, 3, 36, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08})]},
];
export const KICKS: Kick[] = [
  {t: 6.45, a: 0.5, z: 0.4},    // scratch gap
  {t: 21.85, a: 0.55, z: 0.42}, // sting congkel
  {t: 29.6, a: 0.6, z: 0.45},   // boing nyangkut
  {t: 34.78, a: 0.5, z: 0.4},   // gasp twist
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 1.9, a: 0.3}]; // senter hook
