// Maling Ayam set (kit gabungan Kontrakan: kampung + legacy ep9/ep10/base/motion).
// LOCK: warung Bu RT kiri (papan WARUNG BU RT y2.62 menghadap +z, tidak kepotong),
// kandang ayam kiri-depan, pos ronda kanan (papan POS RONDA bawaan prop di atas kepala
// tokoh duduk), pagar bambu kanan-depan z5.9 tempat mentor nyangkut, gang z5-7.6.
// Props 50+: warung+etalase+toples+kerupuk+kecap/sambal, kandang+ayam+karung,
// pos ronda+kentongan gantung+papan HUKUMAN: 7 MALAM tally, pagar bambu, jemuran,
// motor, sepeda, gerobak sayur, lampu jalan x2, bendera RT, papan pengumuman,
// pot bunga x4, kucing tidur, meja+kursi plastik, gelas teh, toples kue, drum air,
// kotak sampah, keranjang belanja, galon, ember, sapu, rak sepatu, sandal, tas ibu,
// pohon, palem, bulan+bintang, linggis congkel, HP glow, zzz, senter satpam, umbul-umbul.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {PosRonda, PapanPengumuman, BenderaRT, LampuJalan, KucingTidur, TasIbu,
  Jemuran, PotBunga, MotorParkir, Sepeda, GerobakSayur, EtalaseWarung,
  MejaKayu, KursiPlastik, BangkuPlastik, LampuTeras, Sandal, RakSepatu, DrumAir,
  KotakSampah, KeranjangBelanja, ToplesKue, GelasTeh, Ember, Sapu,
  Galon, Pagar, Payung, HP} from '../../engine/kits/legacy/props-ep9';
import {BotolKecap, BotolSambal, KerupukKaleng} from '../../engine/kits/legacy/props-ep10';
import {Tree, PalmTree} from '../../engine/kits/legacy/base';
import {idleSway} from '../../engine/kits/legacy/motion';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '11_maling_ayam/mix.wav', bed: null};
export const useSetData = () => useMemo(() => ({}), []);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 16, 12);
const CONE = new THREE.CylinderGeometry(0.05, 1, 1, 16), TOR = new THREE.TorusGeometry(1, 0.14, 10, 24);
const matCache = new Map<string, THREE.Material>();
const M = (c: string, o = 1) => {
  const k = c + o;
  if (!matCache.has(k)) matCache.set(k, o < 1
    ? new THREE.MeshStandardMaterial({color: c, transparent: true, opacity: o, roughness: 0.4})
    : lookToon({color: c}));
  return matCache.get(k)!;
};
type V3 = [number, number, number];
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; o?: number}> = ({p, s, c, r = [0, 0, 0], o}) => (
  <mesh geometry={BOX} material={M(c, o)} position={p} scale={s} rotation={r} castShadow receiveShadow />);
const Cy: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3; o?: number}> = ({p, r, h, c, rot = [0, 0, 0], o}) => (
  <mesh geometry={CYL} material={M(c, o)} position={p} scale={[r, h, r]} rotation={rot} castShadow receiveShadow />);
const Sp: React.FC<{p: V3; r: number; c: string; s?: V3; o?: number}> = ({p, r, c, s = [1, 1, 1], o}) => (
  <mesh geometry={SPH} material={M(c, o)} position={p} scale={[r * s[0], r * s[1], r * s[2]]} castShadow />);
const To: React.FC<{p: V3; r: number; c: string; rot?: V3}> = ({p, r, c, rot = [0, 0, 0]}) => (
  <mesh geometry={TOR} material={M(c)} position={p} scale={[r, r, r]} rotation={rot} castShadow />);

const texCache = new Map<string, THREE.CanvasTexture>();
function signTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (!texCache.has(key)) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d')!, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    texCache.set(key, t);
  }
  return texCache.get(key)!;
}
const SignCard: React.FC<{tex: THREE.Texture; p: V3; w: number; h: number; r?: V3}> = ({tex, p, w, h, r = [0, 0, 0]}) => (
  <mesh geometry={PLANE} position={p} scale={[w, h, 1]} rotation={r}>
    <meshBasicMaterial map={tex} toneMapped={false} side={THREE.DoubleSide} />
  </mesh>);

const Papan: React.FC<{p: V3; text: string; sub?: string; bg: string; fg?: string; w?: number; ry?: number; tilt?: number}> =
  ({p, text, sub, bg, fg = '#ffffff', w = 1.9, ry = 0, tilt = 0}) => {
    const h = sub ? w * 0.34 : w * 0.26;
    const tex = signTex('papan' + text + (sub ?? '') + bg, 1024, sub ? 348 : 266, (g, W, H) => {
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(14, 14, W - 28, H - 28);
      g.fillStyle = fg; g.textAlign = 'center';
      g.font = `900 ${Math.min(150, 900 / (text.length * 0.72))}px Arial`;
      g.fillText(text, W / 2, sub ? H * 0.52 : H * 0.66);
      if (sub) { g.font = 'bold 58px Arial'; g.fillStyle = '#f2e3a0'; g.fillText(sub, W / 2, H * 0.85); }
    });
    return (<group position={p} rotation={[0, ry, tilt]}>
      <B p={[0, 0, -0.025]} s={[w + 0.06, h + 0.06, 0.04]} c="#4a3826" />
      <SignCard tex={tex} p={[0, 0, 0.001]} w={w} h={h} />
    </group>);
  };

const NightSky: React.FC = () => {
  const tex = signTex('nightsky', 2048, 640, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#0d1533'); gr.addColorStop(0.55, '#1b2a5e'); gr.addColorStop(1, '#33477e');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    let seed = 42; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = `rgba(255,255,240,${0.35 + rnd() * 0.65})`;
      const r = rnd() < 0.08 ? 3.2 : 1.7;
      g.beginPath(); g.arc(rnd() * W, rnd() * H * 0.82, r, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#f6ead0'; g.beginPath(); g.arc(W * 0.8, H * 0.2, 52, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#16224c'; g.beginPath(); g.arc(W * 0.8 + 34, H * 0.2 - 14, 46, 0, Math.PI * 2); g.fill();
  });
  return (<mesh geometry={PLANE} position={[0, 8.5, -10]} scale={[76, 23, 1]}>
    <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
  </mesh>);
};

const Umbul: React.FC<{f: number; z: number; y: number}> = ({f, z, y}) => (
  <group>{Array.from({length: 17}, (_, i) => {
    const x = -3.4 + i * 0.425, sag = Math.sin((i / 16) * Math.PI) * -0.42;
    const sway = idleSway(f / 30, 1.3, i * 0.7) * 0.12;
    return (<group key={i} position={[x, y + sag, z]} rotation={[sway, 0, sway * 0.5]}>
      <B p={[0, -0.14, 0]} s={[0.3, 0.28, 0.015]} c={i % 2 ? '#f4efe2' : '#c2262c'} />
    </group>);
  })}</group>);

/** ayam kampung besar terbaca: badan putih, jengger merah, paruh oranye, kaki */
const Ayam: React.FC<{p: V3; ry?: number; s?: number; hop?: number}> = ({p, ry = 0, s = 1, hop = 0}) => (
  <group position={[p[0], p[1] + hop, p[2]]} rotation={[0, ry, 0]} scale={s}>
    <Sp p={[0, 0.34, 0]} r={0.3} c="#f4efe2" s={[1.25, 0.92, 0.9]} />
    <Sp p={[0.34, 0.58, 0]} r={0.17} c="#f4efe2" />
    <Sp p={[0.3, 0.76, 0]} r={0.085} c="#d93a2e" s={[1.1, 0.8, 0.55]} />
    <Sp p={[0.42, 0.72, 0]} r={0.07} c="#d93a2e" s={[1, 0.8, 0.55]} />
    <mesh geometry={CONE} material={M('#f0a832')} position={[0.56, 0.56, 0]} scale={[0.07, 0.2, 0.07]} rotation={[0, 0, -Math.PI / 2]} castShadow />
    <Sp p={[0.4, 0.62, 0.13]} r={0.028} c="#241a30" />
    <Sp p={[0.4, 0.62, -0.13]} r={0.028} c="#241a30" />
    <Sp p={[-0.36, 0.52, 0]} r={0.16} c="#e2d8c2" s={[1.3, 0.55, 0.4]} />
    <Sp p={[-0.05, 0.36, 0.26]} r={0.17} c="#e8dfca" s={[1.25, 0.75, 0.3]} />
    <Cy p={[-0.08, 0.1, 0.1]} r={0.022} h={0.2} c="#f0a832" />
    <Cy p={[0.14, 0.1, -0.1]} r={0.022} h={0.2} c="#f0a832" />
  </group>);

/** kentongan bambu gantung di pos / aksi */
const Kentongan: React.FC<{p: V3; shake?: number; s?: number}> = ({p, shake = 0, s = 1}) => (
  <group position={p} rotation={[0, 0, shake]} scale={s}>
    <Cy p={[0, 0.42, 0]} r={0.11} h={0.85} c="#a87a44" />
    <Cy p={[0, 0.88, 0]} r={0.13} h={0.07} c="#8a5d34" />
    <B p={[0, 0.42, 0.1]} s={[0.07, 0.55, 0.03]} c="#3a2818" />
    <Cy p={[0, 1.02, 0]} r={0.014} h={0.35} c="#5a4630" />
    <Cy p={[0.3, 0.25, 0.08]} r={0.028} h={0.5} c="#6e4526" rot={[0, 0, 0.7]} />
  </group>);

/** senter: badan + kepala kuning + kerucut cahaya */
const Senter: React.FC<{p: V3; r?: V3; on?: boolean}> = ({p, r = [0, 0, 0], on = true}) => (
  <group position={p} rotation={r}>
    <Cy p={[0, 0, 0]} r={0.055} h={0.3} c="#2a2e3a" rot={[Math.PI / 2, 0, 0]} />
    <Cy p={[0, 0, 0.19]} r={0.085} h={0.1} c="#f2c230" rot={[Math.PI / 2, 0, 0]} />
    {on && <mesh geometry={CONE} position={[0, 0, 1.05]} scale={[0.55, 1.7, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
      <meshBasicMaterial color="#ffe996" transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
    </mesh>}
    {on && <pointLight position={[0, 0.1, 0.7]} intensity={2.2} distance={6} decay={1.6} color="#ffd98a" />}
  </group>);

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const t = f / 30, ex = st.extra;
  const malam = ex.includes('malam');
  const sway = idleSway(t, 1.1, 0.5) * 0.03;
  // ayam hook: lari melintas foreground kiri->kanan selama s1 (f 20-170)
  const ayamRun = Math.min(1, Math.max(0, (f - 95) / 85));
  const ayamX = -2.7 + ayamRun * 4.4;
  const hop = Math.abs(Math.sin(t * 11)) * 0.13;
  return (<>
    <Kampung tod={tod} />
    {malam && <NightSky />}

    {/* ===== WARUNG BU RT hero kiri ===== */}
    <group>
      <B p={[-2.2, 1.35, 2.55]} s={[3.8, 2.7, 2.1]} c="#c9a86a" />
      <B p={[-2.2, 0.16, 2.55]} s={[3.94, 0.32, 2.24]} c="#7a6a52" />
      <B p={[-2.2, 3.05, 3.3]} s={[4.5, 0.13, 1.9]} c="#8a4a2e" r={[0.55, 0, 0]} />
      <B p={[-2.2, 3.05, 1.8]} s={[4.5, 0.13, 1.9]} c="#7a4028" r={[-0.55, 0, 0]} />
      <Cy p={[-2.2, 3.5, 2.55]} r={0.09} h={4.5} c="#6e3624" rot={[0, 0, Math.PI / 2]} />
      {/* bukaan warung: gelap + rak barang + lampu hangat */}
      <B p={[-2.2, 1.5, 3.62]} s={[3.1, 1.9, 0.08]} c="#3a2c20" />
      {[0.95, 1.5, 2.05].map((y, ri) => (
        <group key={ri}>
          <B p={[-2.2, y, 3.68]} s={[2.9, 0.05, 0.16]} c="#8a5a34" />
          {Array.from({length: 8}, (_, i) => (
            <B key={i} p={[-3.45 + i * 0.36, y + 0.17, 3.68]} s={[0.24, 0.3, 0.14]}
              c={['#d94f3a', '#3a8ad9', '#f2c230', '#5aa84a', '#e87ab0', '#7a5ad9', '#f0e0b8', '#d98a4a'][(i + ri * 3) % 8]} />
          ))}
        </group>
      ))}
      <pointLight position={[-2.2, 2.1, 4.3]} intensity={6} distance={7} decay={1.6} color="#ffb35e" />
      <Papan p={[-1.72, 2.5, 4.12]} text="WARUNG BU RT" sub="BUKA SAMPAI MALAM" bg="#f2c230" fg="#241a30" w={2.0} />
      <EtalaseWarung p={[-2.55, 0, 4.35]} t={t} />
      <MejaKayu p={[-0.95, 0, 4.5]} w={0.95} d={0.6} t={t} />
      <KursiPlastik p={[-0.95, 0, 5.05]} r={[0, Math.PI, 0]} c="#2e6ea8" t={t} />
      <KursiPlastik p={[-0.95, 0, 3.95]} r={[0, 0, 0]} c="#3a8a4a" t={t} />
      <GelasTeh p={[-1.12, 0.66, 4.45]} t={t} />
      <ToplesKue p={[-0.78, 0.66, 4.58]} s={0.85} t={t} />
      <KerupukKaleng p={[-3.55, 0.95, 4.35]} s={0.9} t={t} />
      <BotolKecap p={[-1.62, 0.95, 4.3]} s={0.85} t={t} />
      <BotolSambal p={[-1.48, 0.95, 4.42]} s={0.85} t={t} />
      <LampuTeras p={[-3.9, 2.35, 3.8]} t={t} on={malam} />
      <Galon p={[-4.05, 0, 4.15]} t={t} />
      <Ember p={[-0.35, 0, 4.1]} c="#7a4a3a" t={t} />
      <Sapu p={[-0.28, 0.1, 3.75]} r={[0.22, 0, 0.12]} t={t} />
      <DrumAir p={[0.05, 0, 3.3]} s={0.85} t={t} />
      <KeranjangBelanja p={[-3.3, 0, 4.95]} s={0.9} t={t} />
      <TasIbu p={[-1.9, 0, 5.05]} r={[0, 0.4, 0]} t={t} />
    </group>

    {/* ===== kandang ayam kiri-depan + karung maling ===== */}
    <group>
      <B p={[-4.3, 0.55, 4.8]} s={[1.3, 1.1, 1.3]} c="#a87a4e" />
      <B p={[-4.3, 1.22, 4.8]} s={[1.55, 0.1, 1.55]} c="#8a4a3a" r={[0, 0, 0.1]} />
      {Array.from({length: 6}, (_, i) => (
        <Cy key={i} p={[-4.82 + i * 0.21, 0.55, 5.48]} r={0.025} h={1.05} c="#c9a86a" />))}
      <B p={[-4.3, 1.02, 5.48]} s={[1.3, 0.05, 0.05]} c="#8a6a3a" />
      <B p={[-4.3, 0.14, 5.48]} s={[1.3, 0.05, 0.05]} c="#8a6a3a" />
      <Ayam p={[-4.55, 0.12, 4.95]} ry={0.5} s={0.72} />
      <Ayam p={[-4.05, 0.12, 4.65]} ry={-0.4} s={0.66} />
      {/* karung */}
      <Sp p={[-3.15, 0.2, 5.5]} r={0.26} c="#8a6f42" s={[0.92, 0.78, 0.88]} />
      <To p={[-3.15, 0.42, 5.5]} r={0.1} c="#6e5630" rot={[Math.PI / 2, 0, 0]} />
    </group>

    {/* ===== pos ronda kanan + kentongan + papan hukuman ===== */}
    <PosRonda p={[3.5, 0, 3.9]} r={[0, -0.12, 0]} s={1.02} t={t} />
    <Kentongan p={[2.72, 1.05, 4.55]} shake={ex.includes('kentongan') ? Math.sin(t * 26) * 0.16 : sway} />
    <group position={[1.55, 0, 4.6]}>
      <Cy p={[-0.55, 1.05, 0]} r={0.035} h={2.1} c="#5a4630" />
      <Cy p={[0.55, 1.05, 0]} r={0.035} h={2.1} c="#5a4630" />
      <Papan p={[0, 2.2, 0.03]} text="HUKUMAN: 7 MALAM" sub="RONDA GANTI MALING" bg="#8c1f28" w={1.7} />
      {/* tally coretan malam */}
      {Array.from({length: 7}, (_, i) => (
        <B key={i} p={[-0.6 + i * 0.2, 1.72, 0.04]} s={[0.045, 0.3, 0.02]} c="#f6efdc" r={[0, 0, i === 4 ? 0.9 : 0.06]} />))}
    </group>
    <PapanPengumuman p={[1.35, 0, 4.35]} r={[0, 0.25, 0]} s={0.85} t={t} />
    <BenderaRT p={[0.95, 0, 3.6]} t={t} />
    <MejaKayu p={[4.35, 0, 4.95]} w={0.9} d={0.58} t={t} />
    <KursiPlastik p={[4.35, 0, 4.45]} r={[0, 0, 0]} c="#2e6ea8" t={t} />
    <GelasTeh p={[4.2, 0.66, 4.9]} t={t} />

    {/* ===== pagar bambu kanan-depan (nyangkut di sini) ===== */}
    <Pagar p={[4.55, 0, 5.9]} w={2.6} c="#a8843e" t={t} />
    <Pagar p={[-3.4, 0, 4.05]} w={1.6} c="#a8843e" t={t} />

    {/* ===== gang lived-in ===== */}
    <LampuJalan p={[5.85, 0, 5.15]} r={[0, Math.PI, 0]} s={0.92} t={t} on={malam} />
    <LampuJalan p={[-4.6, 0, 5.9]} r={[0, 0, 0]} s={0.92} t={t} on={malam} />
    <Jemuran p={[6.1, 0, 4.6]} r={[0, -0.35, 0]} w={2.2} t={t} />
    <MotorParkir p={[6.4, 0, 6.1]} r={[0, Math.PI, 0]} c="#2e4a7a" t={t} />
    <Sepeda p={[-4.7, 0, 6.9]} r={[0, 0.45, 0]} t={t} />
    <GerobakSayur p={[5.9, 0, 5.2]} r={[0, -0.55, 0]} s={0.92} t={t} />
    <Tree pos={[-5.8, 0, 3.0]} s={0.5} />
    <PalmTree pos={[6.7, 0, 2.4]} s={0.8} />
    <PotBunga p={[1.7, 0, 4.7]} flower="#e87ab0" t={t} />
    <PotBunga p={[-3.7, 0, 5.75]} flower="#f2b234" t={t} />
    <PotBunga p={[4.75, 0, 4.35]} flower="#c2264a" t={t} />
    <PotBunga p={[-0.2, 0, 4.85]} flower="#c2264a" t={t} />
    <KucingTidur p={[1.15, 0.02, 5.15]} r={[0, 0.7, 0]} s={1.05} t={t} />
    <BangkuPlastik p={[-3.9, 0, 6.1]} c="#c2262c" t={t} />
    <KotakSampah p={[2.35, 0, 4.95]} t={t} />
    <RakSepatu p={[-4.15, 0, 3.85]} t={t} />
    <Sandal p={[-3.85, 0.02, 4.2]} r={[0, 0.25, 0]} t={t} />
    <Payung p={[4.6, 0.05, 4.15]} r={[0.3, 0, 0.18]} t={t} />

    {/* ===== aksi per shot ===== */}
    {ex.includes('ayam') && f < 95 && <group position={[-1.18, 0.58 + Math.abs(Math.sin(t * 13)) * 0.04, 5.95]} rotation={[0, -0.35, -0.1]}>
      <Ayam p={[0, 0, 0]} ry={-0.2} s={0.66} />
    </group>}
    {ex.includes('ayam') && f >= 95 && <Ayam p={[ayamX, 0, 6.3]} ry={1.05} s={0.78} hop={hop} />}
    {ex.includes('ayam2') && <>
      <Ayam p={[-2.6 + ((t * 0.55) % 5.6), 0, 6.7]} ry={Math.PI / 2} s={0.95} hop={Math.abs(Math.sin(t * 7)) * 0.06} />
      <Ayam p={[2.4 - ((t * 0.4) % 4.6), 0, 7.15]} ry={-Math.PI / 2} s={0.85} hop={Math.abs(Math.sin(t * 6 + 2)) * 0.05} />
    </>}
    {ex.includes('senter') && <Senter p={[-0.28, 0.82, 5.75]} r={[0.12, -1.25, 0]} />}
    {ex.includes('satpam') && <Senter p={[0.78, 0.95, 5.85]} r={[0.1, 0.5, 0]} />}
    {ex.includes('tidur') && <group position={[3.85, 1.75, 4.5]}>
      {[0, 1, 2].map((i) => {
        const ph = ((t * 0.55 + i / 3) % 1);
        return <Papan key={i} p={[ph * 0.35, ph * 0.55, 0]} text="Z" bg="#1b2a5e" fg="#bfe3ff" w={0.22 + ph * 0.22} />;
      })}
    </group>}
    {ex.includes('hp') && <group position={[3.4, 0.94, 4.74]} rotation={[-0.32, 0.18, 0.1]}>
      <B p={[0, 0, 0]} s={[0.19, 0.37, 0.035]} c="#14161c" />
      <mesh geometry={PLANE} position={[0, 0, 0.021]} scale={[0.16, 0.32, 1]}>
        <meshBasicMaterial color="#bfe6ff" toneMapped={false} fog={false} />
      </mesh>
      <B p={[0, 0.1, 0.024]} s={[0.15, 0.035, 0.004]} c="#3a8ad9" />
      <B p={[-0.03, 0.0, 0.024]} s={[0.12, 0.035, 0.004]} c="#5aa84a" />
      <B p={[0.02, -0.1, 0.024]} s={[0.14, 0.035, 0.004]} c="#e87ab0" />
      <pointLight position={[0, 0.35, 0.3]} intensity={4.5} distance={2.6} decay={1.7} color="#9fd4ff" />
    </group>}
    {ex.includes('congkel') && <group position={[-2.08, 1.05, 5.08]} rotation={[0, 0.5, -0.85]}>
      <Cy p={[0, 0, 0]} r={0.028} h={0.72} c="#8a8f96" />
      <B p={[0, 0.4, 0]} s={[0.05, 0.2, 0.03]} c="#6a6f76" r={[0, 0, 0.5]} />
    </group>}
    {ex.includes('nyangkut') && <group>
      <B p={[4.35, 0.66, 5.9]} s={[0.06, 0.55, 0.06]} c="#8a6a2e" r={[0.5, 0, 0.35]} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Sp key={i} p={[4.05 + (i % 3) * 0.3, 1.15 + Math.sin(t * 3 + i * 1.7) * 0.16 - i * 0.05, 6.05]}
          r={0.075} c="#f4efe2" s={[1.5, 0.45, 0.3]} />))}
    </group>}
    {ex.includes('twist') && <Papan p={[3.35, 2.72, 5.2]} text="GURUNYA SENDIRI!" bg="#241a30" fg="#ff8a5a" w={1.7} />}
    {ex.includes('pensiun') && <Papan p={[2.35, 2.42, 5.2]} text="GUE UDAH PENSIUN!" bg="#241a30" fg="#f2c230" w={1.9} />}
    {ex.includes('rame') && <Umbul f={f} z={4.7} y={3.3} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;

export const Overlay: React.FC<{rt: number; width: number; height: number}> = ({rt, width, height}) => {
  const k = width / 1080;
  const card = rt < 1.9 ? ['MALING AYAM', 'KETANGKAP BASAH'] : rt < 3.8 ? ['HUKUMANNYA', 'JAGA RONDA 7 MALAM']
    : rt > 44.6 ? ['MALING JADI', 'SATPAM'] : null;
  if (!card) return null;
  const age = rt < 1.9 ? rt : rt < 3.8 ? rt - 1.9 : rt - 44.6;
  const pop = age < 0.12 ? 0.8 + (age / 0.12) * 0.28 : age < 0.2 ? 1.08 - ((age - 0.12) / 0.08) * 0.08 : 1;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.16, transform: `translateY(-50%) scale(${pop})`, textAlign: 'center', pointerEvents: 'none'}}>
      <div style={{display: 'inline-block', background: '#f6f1e0', border: `${6 * k}px solid #26262e`, borderRadius: 18 * k,
        padding: `${26 * k}px ${44 * k}px`, boxShadow: `0 ${10 * k}px ${24 * k}px rgba(0,0,0,.45)`}}>
        <div style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: Math.min(76, 900 / (card[0].length * 0.74)) * k, lineHeight: 1.05, color: '#26262e', whiteSpace: 'nowrap'}}>{card[0]}</div>
        <div style={{height: 8 * k, background: '#c2262e', margin: `${14 * k}px 0`}} />
        <div style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: Math.min(76, 900 / (card[1].length * 0.74)) * k, lineHeight: 1.05, color: '#8c1f28', whiteSpace: 'nowrap'}}>{card[1]}</div>
      </div>
    </div>
  );
};
