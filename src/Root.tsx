import React from 'react';
import {Composition} from 'remotion';
import {Machine} from './Machine';
import {EngineScene} from './episode2/EngineScene';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Machine"
      component={Machine}
      durationInFrames={1200}
      fps={30}
      width={720}
      height={1280}
    />
    <Composition
      id="Engine"
      component={EngineScene}
      durationInFrames={1500}
      fps={30}
      width={720}
      height={1280}
    />
  </>
);
