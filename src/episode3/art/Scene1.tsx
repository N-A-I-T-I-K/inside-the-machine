import React from 'react';
import {DrillWide, WIDE_MEDIUM} from './DrillWide';
import {ScrewShot} from './ScrewShot';
import {ChuckHero} from './ChuckHero';
import {GearFace} from './GearFace';

/**
 * Scene 1 (frames 0-119). Four hard cuts, no dissolves:
 *   0-14    wide 3/4, drill driving into the girder
 *   15-29   medium, punched in on the head
 *   30-89   close-up on the chuck and the screw
 *   90-104  hero chuck on flat navy
 *   105-119 gearbox face (white cut lands at 115)
 */
export const SCENE1_END = 120;

export const Scene1: React.FC<{frame: number}> = ({frame}) => {
  if (frame >= 105) {
    return <GearFace frame={frame} />;
  }
  if (frame >= 90) {
    return <ChuckHero frame={frame} />;
  }
  if (frame >= 30) {
    return <ScrewShot frame={frame} />;
  }
  if (frame >= 15) {
    return <DrillWide frame={frame} cam={WIDE_MEDIUM} />;
  }
  return <DrillWide frame={frame} />;
};
