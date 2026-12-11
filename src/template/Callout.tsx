import React from 'react';
import {PAL, FONT_SMALL, TYPE, W, H, HARD_SHADOW} from './theme';

/**
 * Standalone part callout: cream tag, red left bar, white 1 px leader line and
 * a square anchor dot. The line is drawn at SNAP 1 so it stays hard.
 */
export const Callout: React.FC<{
  /** Screen-space anchor, i.e. the part the line points at. */
  x: number;
  y: number;
  label: string;
  /** Which way the tag sits from the anchor. */
  side?: 'left' | 'right';
  /** 0..1 entrance. */
  show?: number;
}> = ({x, y, label, side = 'right', show = 1}) => {
  const tagW = 24 + label.length * 11;
  const tagX = side === 'right' ? x + 70 : x - 70 - tagW;
  const tagY = y - 46;
  const lineX = side === 'right' ? tagX : tagX + tagW;

  return (
    <div style={{position: 'absolute', inset: 0, opacity: show, pointerEvents: 'none'}}>
      <svg width={W} height={H} shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
        <line x1={x} y1={y} x2={lineX} y2={tagY + 18} stroke={PAL.white} strokeWidth={2} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: x - 4,
          top: y - 4,
          width: 8,
          height: 8,
          background: PAL.white,
          border: `1px solid ${PAL.ink}`,
        }}
      />
      <div style={{position: 'absolute', left: tagX, top: tagY, display: 'flex', background: PAL.ink, padding: 2, boxShadow: HARD_SHADOW}}>
        <div style={{display: 'flex', background: PAL.cream, border: `2px solid ${PAL.gold}`}}>
          <div style={{width: 9, background: PAL.red}} />
          <div
            style={{
              padding: '4px 10px',
              fontFamily: FONT_SMALL,
              fontWeight: 700,
              fontSize: TYPE.callout,
              color: PAL.ink,
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};
