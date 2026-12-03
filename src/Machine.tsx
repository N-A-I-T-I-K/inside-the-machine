import React, {useEffect, useMemo, useState} from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Cam, camMap, lerp} from './pixel/Camera';
import {Cpu} from './pixel/Cpu';
import {Bits} from './pixel/Bits';
import {Hud, HudCount} from './pixel/Hud';
import {Title} from './pixel/Title';
import {Callout} from './pixel/Callout';
import {Wave} from './pixel/Wave';
import {Scale} from './pixel/Scale';
import {project} from './pixel/iso';
import {H, W} from './pixel/grid';
import {C} from './pixel/palette';
import {loadPixelFont} from './pixel/Font';

const MOVE = 45;

type CalloutSpec = {
  x: number;
  y: number;
  z: number;
  dx: number;
  dy: number;
  lines: string[];
  /** Anchor rides with the exploded package when true. */
  lift?: boolean;
};

type Stage = {
  at: number;
  cam: Cam;
  value: string;
  unit: string;
  title: string;
  title2?: string;
  count: string;
  scale: string;
  callouts: CalloutSpec[];
};

const HOME: Cam = {cx: 360, cy: 650, zoom: 1};

const STAGES: Stage[] = [
  {at: 0, cam: HOME, value: '5.0', unit: 'GHZ', title: 'HOW A CPU', title2: 'THINKS?', count: 'LIVE', scale: '3 CM', callouts: []},
  {
    at: 150,
    cam: {cx: 360, cy: 646, zoom: 1.9},
    value: '1,700',
    unit: 'CONTACTS',
    title: 'PACKAGE',
    count: 'LGA 1700',
    scale: '1 CM',
    callouts: [{x: -5, y: 5, z: 1.2, lift: true, dx: -205, dy: -130, lines: ['PACKAGE', '1,700 CONTACTS']}],
  },
  {
    at: 380,
    cam: {cx: 360, cy: 636, zoom: 2.2},
    value: '3',
    unit: 'NM',
    title: 'THE LID LIFTS',
    count: 'ONE DIE',
    scale: '1.4 CM',
    callouts: [{x: -2.3, y: 2.3, z: 1.65, dx: 190, dy: 120, lines: ['DIE', 'PURE SILICON']}],
  },
  {
    at: 640,
    cam: {cx: 360, cy: 612, zoom: 4.5},
    value: '4',
    unit: 'CORES',
    title: 'CORE',
    count: 'X86',
    scale: '7 MM',
    callouts: [{x: -2.15, y: 2.15, z: 1.77, dx: -200, dy: -120, lines: ['ONE CORE', 'ONE JOB']}],
  },
  {
    at: 880,
    cam: {cx: 360, cy: 605, zoom: 9},
    value: '0.2',
    unit: 'NS',
    title: 'TRANSISTOR',
    count: '3 BILLION',
    scale: '3 MM',
    callouts: [{x: -2.15, y: 2.15, z: 1.77, dx: 175, dy: 205, lines: ['ON = 1', 'OFF = 0']}],
  },
  {
    at: 1080,
    cam: HOME,
    value: '5.0',
    unit: 'GHZ',
    title: 'ALL IT DOES',
    title2: 'IS SWITCH',
    count: 'LIVE',
    scale: '3 CM',
    callouts: [],
  },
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
        zoom: Math.exp(lerp(Math.log(prev.zoom), Math.log(s.cam.zoom), p)),
      };
    }
    prev = s.cam;
  }
  return prev;
}

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Machine: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  const [handle] = useState(() => delayRender('pixel font'));
  useEffect(() => {
    loadPixelFont()
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);

  const cam = camAt(frame, STAGES);

  // Screen time, throttled by zoom so the electrons crawl when we are deep inside.
  const clock = useMemo(() => {
    const out = new Float64Array(durationInFrames);
    let t = 0;
    for (let f = 0; f < durationInFrames; f++) {
      const speed = interpolate(camAt(f, STAGES).zoom, [1, 9], [1, 0.12], clamp);
      t += speed / fps;
      out[f] = t;
    }
    return out;
  }, [durationInFrames, fps]);

  const idx = STAGES.reduce((acc, s, i) => (frame >= s.at ? i : acc), 0);
  const stage = STAGES[idx];
  const nextAt = STAGES[idx + 1]?.at ?? durationInFrames;

  const rise = spring({frame: frame - stage.at, fps, config: {damping: 200, mass: 0.6}});
  const fade = interpolate(frame, [nextAt - 45, nextAt - 15], [1, 0], clamp);
  const show = Math.min(rise, fade);

  const calloutShow = Math.min(
    spring({frame: frame - stage.at - 12, fps, config: {damping: 200, mass: 0.7}}),
    fade,
  );

  const explode = interpolate(frame, [300, 385, 1040, 1115], [0, 1, 1, 0], clamp);
  const waveShow = interpolate(frame, [0, 18], [0, 1], clamp);
  const stretch = interpolate(cam.zoom, [1, 9], [1, 5], clamp);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bgTop} 0%, ${C.bgBottom} 100%)`, overflow: 'hidden'}}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        shapeRendering="crispEdges"
        style={{position: 'absolute', inset: 0}}
      >
        <Cpu explode={explode} frame={frame} map={camMap(cam)} zoom={cam.zoom} />
        <Bits t={clock[Math.min(frame, durationInFrames - 1)]} map={camMap(cam)} />
      </svg>

      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 55%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Title line1={stage.title} line2={stage.title2} show={show} />

      <Hud value={stage.value} unit={stage.unit} zoom={Math.round(cam.zoom * 1000)} count={stage.count} show={Math.min(1, fade)} />
      <HudCount count={stage.count} show={Math.min(1, fade)} />

      {stage.callouts.map((c, i) => (
        <Callout
          key={`${idx}-${i}`}
          at={project(c.x, c.y, c.z + (c.lift ? explode * 5 * cam.zoom : 0))}
          cam={cam}
          dx={c.dx}
          dy={c.dy}
          lines={c.lines}
          show={calloutShow}
        />
      ))}

      <Wave frame={frame} stretch={stretch} show={waveShow} />
      <Scale label={stage.scale} show={Math.min(1, fade)} />

      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 4px)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
