import React from 'react';
import {C} from './palette';
import {box, COLS, H, PX, Rect, ROWS, W} from './grid';

export type PartId = 'package' | 'die' | 'core';

const row = (fn: (i: number) => Rect, count: number): Rect[] =>
  Array.from({length: count}, (_, i) => fn(i));

const PIN_Y = Array.from({length: 9}, (_, i) => 33 + i * 3);

const board: Rect[] = [
  {x: 0, y: 0, w: COLS, h: ROWS, c: C.board},
  ...row(
    (i) => ({x: i * 6, y: 0, w: 0.1, h: ROWS, c: C.boardLine, o: 0.5}),
    10,
  ),
  ...row(
    (i) => ({x: 0, y: i * 6, w: COLS, h: 0.1, c: C.boardLine, o: 0.5}),
    17,
  ),
  ...PIN_Y.flatMap((y): Rect[] => [
    {x: 0, y, w: 11, h: 0.4, c: C.trace},
    {x: 43, y, w: 11, h: 0.4, c: C.trace},
    {x: 11, y: -0.3, w: 3, h: 1, c: C.pin},
    {x: 40, y: -0.3, w: 3, h: 1, c: C.pin},
  ]),
  {x: 14, y: 32, w: 26, h: 26, c: C.pkg},
  {x: 14, y: 32, w: 26, h: 1, c: C.pkgHi},
  {x: 14, y: 57, w: 26, h: 1, c: C.pkgLo},
  {x: 14, y: 32, w: 1, h: 26, c: C.pkgHi},
  {x: 39, y: 32, w: 1, h: 26, c: C.pkgLo},
  {x: 19, y: 37, w: 16, h: 16, c: C.die},
  {x: 19, y: 37, w: 16, h: 1, c: C.dieHi},
];

const cores: Rect[] = [
  {x: 20, y: 38, w: 7, h: 7, c: C.core},
  {x: 28, y: 38, w: 7, h: 7, c: C.core},
  {x: 20, y: 46, w: 7, h: 7, c: C.core},
  {x: 28, y: 46, w: 7, h: 7, c: C.core},
];

// 8x8 grid of transistors inside the top-left core.
const transistors: Rect[] = row(
  (i) => ({
    x: 20 + (i % 8),
    y: 38 + Math.floor(i / 8),
    w: 0.8,
    h: 0.8,
    c: C.coreHi,
    o: 0.85,
  }),
  64,
);

const HL: Record<PartId, Rect> = {
  package: {x: 13, y: 31, w: 28, h: 28, c: 'transparent'},
  die: {x: 18, y: 36, w: 18, h: 18, c: 'transparent'},
  core: {x: 19.5, y: 37.5, w: 8, h: 8, c: 'transparent'},
};

const all: Rect[] = [...board, ...cores, ...transistors];

export const Chip: React.FC<{part: PartId | null; pulse: number}> = ({
  part,
  pulse,
}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H}}>
    {all.map((r, i) => (
      <div key={i} style={{position: 'absolute', ...box(r)}} />
    ))}

    {part ? (
      <div
        style={{
          position: 'absolute',
          ...box(HL[part]),
          border: `${PX * 0.2}px solid ${C.glow}`,
          boxShadow: `0 0 ${20 + pulse * 24}px ${C.glow}`,
          opacity: 0.55 + pulse * 0.45,
        }}
      />
    ) : null}
  </div>
);
