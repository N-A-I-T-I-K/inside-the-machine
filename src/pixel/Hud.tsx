import React from 'react';
import {C} from './palette';
import {PixelText} from './Label';

/** Top-left measurement block, like the reference's "4.308 MS / x400". */
export const Hud: React.FC<{
  value: string;
  unit: string;
  zoom: number;
  count: string;
  show: number;
}> = ({value, unit, zoom, count, show}) => (
  <div
    style={{
      position: 'absolute',
      left: 44,
      top: 52,
      opacity: show,
      transform: `translateY(${(1 - show) * -20}px)`,
    }}
  >
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 12}}>
      <PixelText size={52}>
        {value}
      </PixelText>
      <PixelText size={24} style={{paddingBottom: 8}}>
        {unit}
      </PixelText>
    </div>
    <div style={{marginTop: 8}}>
      <PixelText size={26} color={C.accent}>
        x{zoom.toLocaleString('en-US')}
      </PixelText>
    </div>
  </div>
);

/** Top-right ticking counter. */
export const HudCount: React.FC<{count: string; show: number}> = ({count, show}) => (
  <div
    style={{
      position: 'absolute',
      right: 44,
      top: 60,
      textAlign: 'right',
      opacity: show,
    }}
  >
    <PixelText size={30} color={C.accent2}>
      {count}
    </PixelText>
  </div>
);
