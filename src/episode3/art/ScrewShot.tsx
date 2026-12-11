import React from 'react';
import {PAL} from '../../template/theme';
import {ArcSparks, Rivet, SparkField, SvgGlow} from './primitives';

/**
 * 1-3 s: extreme close-up of the chuck and the screw biting into the girder
 * face. Brown plated wall on the left, gold girder on the right, and the
 * contact blooming as the screw sinks in.
 */

const GX = 424;
const CONTACT = {x: 452, y: 668};

/** 0.15 at frame 30, 1 at frame 88: the friction glow ramps with the screw. */
const heatAt = (frame: number): number => Math.min(1, 0.15 + (frame - 30) / 78);

const Wall: React.FC = () => (
  <g>
    <rect x={0} y={0} width={110} height={1280} fill={PAL.brownNight} />
    <rect x={110} y={0} width={80} height={1280} fill={PAL.brown} />
    <rect x={190} y={0} width={72} height={1280} fill={PAL.brownMid} />
    <rect x={262} y={0} width={162} height={1280} fill={PAL.brown} />
    <rect x={108} y={0} width={6} height={1280} fill={PAL.brownNight} />
    <rect x={188} y={0} width={6} height={1280} fill={PAL.brownNight} />
    <rect x={260} y={0} width={6} height={1280} fill={PAL.brownNight} />

    {/* Hard diagonal plate seams. */}
    <line x1={0} y1={300} x2={430} y2={540} stroke={PAL.brownNight} strokeWidth={9} />
    <line x1={0} y1={660} x2={430} y2={980} stroke={PAL.brownNight} strokeWidth={8} />
    <line x1={0} y1={1040} x2={300} y2={1280} stroke={PAL.brownNight} strokeWidth={8} />
    <line x1={0} y1={292} x2={430} y2={532} stroke={PAL.brownMid} strokeWidth={3} opacity={0.5} />
  </g>
);

const Girder: React.FC = () => (
  <g>
    <rect x={GX} y={0} width={20} height={1280} fill={PAL.goldHi} />
    <rect x={GX + 20} y={0} width={10} height={1280} fill={PAL.goldDeep} />
    <rect x={GX + 30} y={0} width={100} height={1280} fill={PAL.gold} />
    <rect x={GX + 130} y={0} width={10} height={1280} fill={PAL.goldDark} />
    <rect x={GX + 140} y={0} width={60} height={1280} fill={PAL.gold} />
    <rect x={GX + 200} y={0} width={12} height={1280} fill={PAL.goldDeep} />
    <rect x={GX + 212} y={0} width={84} height={1280} fill={PAL.navyDeep} />
    <rect x={GX + 212} y={0} width={10} height={1280} fill={PAL.goldDark} />

    {/* Cross braces. */}
    <rect x={GX} y={1000} width={212} height={14} fill={PAL.goldDark} />
    <rect x={GX} y={1014} width={212} height={6} fill={PAL.goldHi} opacity={0.6} />

    <Rivet x={500} y={1082} r={32} />
    <Rivet x={500} y={232} r={26} />
    <Rivet x={560} y={1082} r={12} />
  </g>
);

const Chuck: React.FC = () => (
  <g>
    {/* Cropped body and collar. */}
    <rect x={-40} y={604} width={92} height={130} fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={2} />
    <rect x={-40} y={604} width={92} height={12} fill={PAL.steel} />
    <rect x={-40} y={722} width={92} height={12} fill={PAL.ink} />
    <ellipse cx={54} cy={669} rx={26} ry={68} fill={PAL.steel} stroke={PAL.ink} strokeWidth={2} />
    <ellipse cx={54} cy={669} rx={15} ry={52} fill={PAL.steelDark} />

    {/* Shaft, tapering to the bit. */}
    <polygon points="80,646 300,640 300,700 80,694" fill={PAL.steel} />
    <polygon points="80,646 300,640 300,657 80,663" fill={PAL.steelBright} />
    <polygon points="80,682 300,698 300,704 80,692" fill={PAL.steelDark} />

    {/* Jaws and bit tip. */}
    <polygon points="300,644 358,656 358,682 300,696" fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={2} />
    <polygon points="300,658 358,662 358,672 300,680" fill={PAL.steel} />
    <rect x={354} y={660} width={70} height={13} fill={PAL.steelBright} stroke={PAL.ink} strokeWidth={1} />
    <rect x={354} y={660} width={70} height={4} fill={PAL.white} />
  </g>
);

/** The raised washer the screw bites into, with a white-hot crown. */
const Plate: React.FC<{heat: number}> = ({heat}) => (
  <g>
    <ellipse cx={CONTACT.x} cy={CONTACT.y} rx={54} ry={62} fill={PAL.steel} stroke={PAL.ink} strokeWidth={3} />
    <ellipse cx={CONTACT.x} cy={CONTACT.y} rx={42} ry={49} fill={PAL.steelBright} />
    <ellipse cx={CONTACT.x} cy={CONTACT.y} rx={24} ry={29} fill={PAL.steelDark} />
    <ellipse cx={CONTACT.x} cy={CONTACT.y} rx={58} ry={66} fill="none" stroke={PAL.goldDeep} strokeWidth={3} />
    <rect x={CONTACT.x - 11} y={CONTACT.y - 13} width={22} height={26} fill={PAL.white} opacity={0.35 + heat * 0.65} />
    <rect x={CONTACT.x - 7} y={CONTACT.y - 9} width={14} height={18} fill={PAL.white} opacity={heat} />
  </g>
);

export const ScrewShot: React.FC<{frame: number}> = ({frame}) => {
  const heat = heatAt(frame);

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={720} height={1280} shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
        <Wall />
        <Girder />
        <Chuck />
        <Plate heat={heat} />
        <SparkField frame={frame} x={300} y={820} count={12} spread={280} />
        <ArcSparks frame={frame} x={410} y={CONTACT.y} count={4} />
        <SvgGlow id="screw-glow" x={CONTACT.x} y={CONTACT.y} r={190} opacity={0.32 + heat * 0.6} />
      </svg>

      {/* Soft upper-left key light, baked. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(560px 520px at 18% 12%, rgba(255,206,140,0.10), transparent 70%)',
        }}
      />
    </div>
  );
};
