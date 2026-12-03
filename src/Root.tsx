import React from 'react';
import {Composition} from 'remotion';
import {Machine} from './Machine';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Machine"
    component={Machine}
    durationInFrames={1260}
    fps={30}
    width={540}
    height={960}
  />
);
