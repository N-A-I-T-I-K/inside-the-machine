import React from 'react';
import {C} from './palette';
import {W} from './grid';

export const Label: React.FC<{
  n: number;
  total: number;
  title: string;
  sub: string;
  show: number;
}> = ({n, total, title, sub, show}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 960}}>
    <div
      style={{
        position: 'absolute',
        left: 40,
        top: 44,
        fontFamily: 'monospace',
        fontSize: 20,
        letterSpacing: 4,
        color: C.dim,
        opacity: show * 0.9,
      }}
    >
      {String(n).padStart(2, '0')} / {String(total).padStart(2, '0')}
    </div>

    <div
      style={{
        position: 'absolute',
        left: 40,
        right: 40,
        bottom: 150,
        fontFamily: 'monospace',
        opacity: show,
        transform: `translateY(${(1 - show) * 30}px)`,
      }}
    >
      <div
        style={{
          fontSize: 44,
          lineHeight: 1.05,
          fontWeight: 700,
          letterSpacing: -1,
          color: C.text,
          textShadow: `0 0 18px ${C.glow}55`,
        }}
      >
        {title}
      </div>
      {sub ? (
        <div
          style={{
            marginTop: 10,
            fontSize: 22,
            letterSpacing: 2,
            color: C.glow,
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  </div>
);
