import React from 'react';
import {C} from './palette';
import {box, PX} from './grid';

const PIN_Y = [33, 36, 39, 42, 45, 48, 51, 54, 57];

/** Electrons crawling along the traces. `t` is accumulated time in seconds. */
export const Bits: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', inset: 0}}>
    {PIN_Y.map((y, i) => {
      const p = (t * 0.55 + i * 0.31) % 1;
      return (
        <React.Fragment key={i}>
          <div
            style={{
              position: 'absolute',
              ...box({x: p * 10, y: y - 0.35, w: 1, h: 1, c: C.bit}),
              boxShadow: `0 0 ${PX}px ${C.bit}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              ...box({x: 54 - p * 10, y: y - 0.35, w: 1, h: 1, c: C.bit}),
              boxShadow: `0 0 ${PX}px ${C.bit}`,
            }}
          />
        </React.Fragment>
      );
    })}
  </div>
);
