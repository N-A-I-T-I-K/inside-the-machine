import {interpolate} from 'remotion';
import {cylState, FIRE_OFF} from './Engine';

/** Crank speed in revolutions per VIDEO second. The film is slow motion: 1/25 real speed. */
export const SLOW = 0.04;
const KEYS: [number, number][] = [
  [0, 0.4], [120, 0.4], [135, 0.5], [330, 0.5], [520, 0.9], [720, 1.4], [900, 1.4], [1080, 3.0], [1110, 3.0], [1195, 0.8],
];
const clampOpt = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const rev = (f: number) => interpolate(f, KEYS.map((k) => k[0]), KEYS.map((k) => k[1]), clampOpt);

/** Real RPM that the slow-motion crank speed stands for. */
export const rpm = (f: number) => Math.round((rev(f) * 60) / SLOW / 50) * 50;

const PSI0 = 300;
export const PSI: number[] = (() => {
  const out: number[] = [];
  let a = PSI0;
  for (let f = 0; f < 1200; f++) {
    out.push(a);
    a += 12 * rev(f); // 360 deg per rev / 30 fps
  }
  return out;
})();

/** Frames at which a cylinder ignites (cycle angle crosses 0), with the cylinder number 1..4. */
export const IGNITIONS: {f: number; cyl: number}[] = (() => {
  const out: {f: number; cyl: number}[] = [];
  for (let f = 1; f < 1200; f++) {
    for (let i = 0; i < 4; i++) {
      const prev = cylState(PSI[f - 1], i).a;
      const cur = cylState(PSI[f], i).a;
      if (cur < prev) out.push({f, cyl: i + 1});
    }
  }
  return out;
})();
export {FIRE_OFF};
