import React from 'react';
import {C} from './palette';
import {Cam, toScreen} from './Camera';
import {PixelText} from './Label';
import {H, W} from './grid';

const BW = 210;
const PAD = 24;

/**
 * Leader line from a point on the machine out to a label.
 * The end point is clamped inside the frame so labels never fall off screen.
 */
export const Callout: React.FC<{
  at: {x: number; y: number};
  cam: Cam;
  dx: number;
  dy: number;
  lines: string[];
  show: number;
}> = ({at, cam, dx, dy, lines, show}) => {
  const s = toScreen(at, cam);

  const ex = Math.max(PAD, Math.min(W - PAD, s.x + dx));
  const ey = Math.max(190, Math.min(H - 260, s.y + dy));

  const len = Math.hypot(ex - s.x, ey - s.y);
  const angle = (Math.atan2(ey - s.y, ex - s.x) * 180) / Math.PI;

  const left = Math.max(
    PAD,
    Math.min(W - PAD - BW, ex + 12 + BW > W - PAD ? ex - BW - 12 : ex + 12),
  );

  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: show}}>
      <div
        style={{
          position: 'absolute',
          left: s.x,
          top: s.y,
          width: len * show,
          height: 2,
          background: C.accent2,
          transform: `rotate(${angle}deg)`,
          transformOrigin: '0 0',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: s.x - 4,
          top: s.y - 4,
          width: 8,
          height: 8,
          background: C.accent2,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left,
          top: ey - 14,
          width: BW,
        }}
      >
        {lines.map((l, i) => (
          <div key={i} style={{marginBottom: 2}}>
            <PixelText size={i === 0 ? 18 : 16} color={i === 0 ? C.white : C.accent}>
              {l}
            </PixelText>
          </div>
        ))}
      </div>
    </div>
  );
};
