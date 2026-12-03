import React from 'react';
import {H, W} from './grid';

export type Cam = {cx: number; cy: number; scale: number};

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export const Camera: React.FC<{cam: Cam; children: React.ReactNode}> = ({
  cam,
  children,
}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
    <div
      style={{
        position: 'absolute',
        width: W,
        height: H,
        transformOrigin: '0 0',
        willChange: 'transform',
        transform: `translate(${W / 2}px, ${H / 2}px) scale(${cam.scale}) translate(${-cam.cx}px, ${-cam.cy}px)`,
      }}
    >
      {children}
    </div>
  </div>
);
