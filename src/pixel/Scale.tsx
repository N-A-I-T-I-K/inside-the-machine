import React from 'react';
import {C} from './palette';
import {PixelText} from './Label';

/** Map-style scale bar, bottom left. Changes with the zoom so it stays honest. */
export const Scale: React.FC<{label: string; show: number; width?: number}> = ({
  label,
  show,
  width = 132,
}) => {
  const x = 44;
  const y = 986;

  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: show}}>
      <PixelText size={16} color={C.dim}>
        {label}
      </PixelText>
      <div style={{position: 'relative', marginTop: 6, width, height: 12}}>
        <div style={{position: 'absolute', left: 0, top: 4, width, height: 4, background: C.dim}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 4, height: 12, background: C.dim}} />
        <div style={{position: 'absolute', left: width - 4, top: 0, width: 4, height: 12, background: C.dim}} />
      </div>
    </div>
  );
};
