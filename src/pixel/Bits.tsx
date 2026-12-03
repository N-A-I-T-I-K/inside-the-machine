import React from 'react';
import {C} from './palette';
import {asPoints, MapPt, U} from './iso';

/** Electrons running around the board traces. `t` is seconds of screen time. */
export const Bits: React.FC<{t: number; map: MapPt}> = ({t, map}) => {
  const out: React.ReactNode[] = [];
  const EDGE = 8.6;

  for (let i = 0; i < 7; i++) {
    const p = (t * 0.38 + i * 0.14) % 1;
    const v = -EDGE + p * EDGE * 2;
    const edges: [number, number][] = [
      [v, -EDGE],
      [v, EDGE],
      [-EDGE, v],
      [EDGE, v],
    ];
    edges.forEach(([x, y], k) => {
      out.push(
        <polygon
          key={`b${i}-${k}`}
          points={asPoints(
            [
              [x, y, 1.25],
              [x + 0.45, y, 1.25],
              [x + 0.45, y + 0.45, 1.25],
              [x, y + 0.45, 1.25],
            ],
            U,
            map,
          )}
          fill={C.glow}
        />,
      );
    });
  }

  return <g>{out}</g>;
};
