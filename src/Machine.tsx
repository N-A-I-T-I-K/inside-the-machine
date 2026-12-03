import React, {useMemo} from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Cam, Camera, lerp} from './pixel/Camera';
import {Chip, PartId} from './pixel/Chip';
import {Bits} from './pixel/Bits';
import {Label} from './pixel/Label';
import {C} from './pixel/palette';
import {W} from './pixel/grid';

const MOVE = 50;

type Stage = {
  at: number;
  cam: Cam;
  part: PartId | null;
  title: string;
  sub: string;
};

/**
 * at = frame the camera ARRIVES. It travels for MOVE frames before that.
 * Integer scales keep the pixel edges crisp.
 */
export const STAGES: Stage[] = [
  {at: 0, cam: {cx: 270, cy: 480, scale: 1}, part: null, title: 'HOW A CPU THINKS', sub: 'a look inside the machine'},
  {at: 120, cam: {cx: 270, cy: 450, scale: 2}, part: 'package', title: 'PACKAGE', sub: 'protects the silicon'},
  {at: 400, cam: {cx: 270, cy: 450, scale: 4}, part: 'die', title: 'DIE', sub: 'the actual chip'},
  {at: 670, cam: {cx: 235, cy: 415, scale: 9}, part: 'core', title: 'CORE', sub: 'does the math'},
  {at: 920, cam: {cx: 235, cy: 415, scale: 16}, part: 'core', title: 'TRANSISTORS', sub: 'on, or off. nothing else'},
  {at: 1130, cam: {cx: 270, cy: 480, scale: 1}, part: null, title: 'BILLIONS OF SWITCHES', sub: 'all of them, always'},
];

function camAt(frame: number, stages: Stage[]): Cam {
  let prev = stages[0].cam;
  for (let i = 1; i < stages.length; i++) {
    const s = stages[i];
    const start = s.at - MOVE;
    if (frame < start) return prev;
    if (frame < s.at) {
      const p = interpolate(frame, [start, s.at], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        cx: lerp(prev.cx, s.cam.cx, p),
        cy: lerp(prev.cy, s.cam.cy, p),
        scale: Math.exp(lerp(Math.log(prev.scale), Math.log(s.cam.scale), p)),
      };
    }
    prev = s.cam;
  }
  return prev;
}

/** 1 = normal speed, ~0.1 = the slow-mo crawl when we are deep inside the chip. */
const speedAt = (scale: number) =>
  interpolate(scale, [1, 16], [1, 0.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const Machine: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  const cam = camAt(frame, STAGES);

  // Integrate the (variable) speed so the electrons literally slow down.
  const clock = useMemo(() => {
    const out = new Float64Array(durationInFrames);
    let t = 0;
    for (let f = 0; f < durationInFrames; f++) {
      t += speedAt(camAt(f, STAGES).scale) / fps;
      out[f] = t;
    }
    return out;
  }, [durationInFrames, fps]);

  const idx = STAGES.reduce((acc, s, i) => (frame >= s.at ? i : acc), 0);
  const stage = STAGES[idx];
  const show = spring({
    frame: frame - stage.at,
    fps,
    config: {damping: 200, mass: 0.6},
  });

  return (
    <AbsoluteFill style={{backgroundColor: C.bg}}>
      <Camera cam={cam}>
        <Chip part={stage.part} pulse={0.5 + 0.5 * Math.sin(frame / 9)} />
        <Bits t={clock[Math.min(frame, durationInFrames - 1)]} />
      </Camera>

      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.65) 100%)`,
          pointerEvents: 'none',
        }}
      />

      <Label
        n={idx + 1}
        total={STAGES.length}
        title={stage.title}
        sub={stage.sub}
        show={show}
      />

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: 4,
          width: W * (frame / (durationInFrames - 1)),
          background: C.glow,
          opacity: 0.6,
        }}
      />
    </AbsoluteFill>
  );
};
