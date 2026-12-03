import React from 'react';
import {C} from './palette';
import {W} from './grid';

/** Clock signal at the bottom. Stretches as the video slows down. */
export const Wave: React.FC<{frame: number; stretch: number; show: number}> = ({
  frame,
  stretch,
  show,
}) => {
  const period = 26 * stretch;
  const phase = frame * 3;
  const pts: string[] = [];

  for (let x = 0; x <= W; x += 6) {
    const on = ((x + phase) % period) < period / 2;
    pts.push(`${x},${on ? 46 : 96}`);
  }

  return (
    <svg
      width={W}
      height={120}
      viewBox={`0 0 ${W} 120`}
      style={{position: 'absolute', left: 0, bottom: 96, opacity: show}}
      shapeRendering="crispEdges"
    >
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke={C.accent2}
        strokeWidth={3}
        opacity={0.9}
      />
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke={C.accent2}
        strokeWidth={9}
        opacity={0.12}
      />
    </svg>
  );
};
