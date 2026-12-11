import React from 'react';
import {FONT_SMALL, PAL} from '../../template/theme';

/**
 * Scene 5b art: the whole drill, side profile, nose right.
 *
 * Measured off f038/f039: yellow head with the nameplate, the dark motor disc at
 * the head's right end with the red windings, dark grip with a red trigger under
 * the heel, yellow base plate, and the 18V battery pack hanging off the bottom.
 *
 * The front of the drivetrain (coils, numbered collar, end plate, chuck, bit) is
 * a separate stack driven by `spread`: 1 is the exploded pose from f038, 0 is
 * the seated drill from 19 s. Everything shares the axis at cy 502.
 */

const CY = 502;

/** Chuck centre, for the glow orb the scene draws. */
export const CHUCK_C = {x: 566, y: CY} as const;

type StackProps = {spread: number};

const Head: React.FC = () => (
  <g>
    <rect x={22} y={384} width={242} height={238} rx={46} fill={PAL.gold} stroke={PAL.ink} strokeWidth={4} />
    <rect x={30} y={392} width={226} height={34} rx={16} fill={PAL.goldHi} opacity={0.85} />
    <rect x={30} y={566} width={226} height={34} rx={16} fill={PAL.goldDeep} opacity={0.55} />
    {/* Nameplate. */}
    <rect x={40} y={462} width={154} height={94} rx={6} fill="#141C3A" stroke={PAL.cream} strokeWidth={2} />
    <text x={46} y={492} fontFamily={FONT_SMALL} fontWeight={700} fontSize={17} fill={PAL.goldHi}>
      ENGINEERED
    </text>
    <text x={46} y={516} fontFamily={FONT_SMALL} fontWeight={700} fontSize={17} fill={PAL.goldHi}>
      WITHIN1
    </text>
    <rect x={46} y={528} width={102} height={5} fill={PAL.goldDeep} />
    {/* Vent on the crown. */}
    <ellipse cx={110} cy={414} rx={38} ry={12} fill={PAL.navyDeep} opacity={0.35} />
  </g>
);

const Motor: React.FC = () => (
  <g>
    <ellipse cx={256} cy={CY} rx={88} ry={122} fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={4} />
    <ellipse cx={252} cy={CY} rx={66} ry={98} fill={PAL.brownNight} />
    <ellipse cx={252} cy={CY} rx={52} ry={80} fill={PAL.red} opacity={0.9} />
    <ellipse cx={246} cy={CY - 26} rx={30} ry={30} fill={PAL.redHi} opacity={0.65} />
    <ellipse cx={252} cy={CY} rx={22} ry={34} fill={PAL.steelDark} />
    {[0, 120, 240].map((a) => (
      <g key={a} transform={`rotate(${a} 252 ${CY})`}>
        <rect x={238} y={CY - 96} width={26} height={44} rx={10} fill={PAL.cream} opacity={0.85} />
      </g>
    ))}
    <ellipse cx={252} cy={CY} rx={66} ry={98} fill="none" stroke={PAL.copper} strokeWidth={9} opacity={0.9} />
  </g>
);

const Grip: React.FC = () => (
  <g>
    <polygon points="152,590 240,590 246,900 160,900" fill={PAL.navyEdge} stroke={PAL.ink} strokeWidth={4} />
    <polygon points="152,590 176,590 182,900 160,900" fill={PAL.gold} opacity={0.95} />
    <rect x={190} y={648} width={56} height={244} rx={16} fill={PAL.navyDeep} opacity={0.55} />
    <rect x={228} y={604} width={32} height={74} rx={12} fill={PAL.red} stroke={PAL.ink} strokeWidth={3} />
    <rect x={234} y={610} width={9} height={58} fill={PAL.redHi} />
    <circle cx={214} cy={700} r={9} fill={PAL.navyDeep} stroke={PAL.ink} strokeWidth={2} />
  </g>
);

const Battery: React.FC = () => (
  <g>
    {/* Yellow base plate. */}
    <rect x={34} y={886} width={276} height={78} rx={14} fill={PAL.gold} stroke={PAL.ink} strokeWidth={4} />
    <rect x={42} y={894} width={258} height={20} rx={8} fill={PAL.goldHi} opacity={0.7} />
    <ellipse cx={104} cy={916} rx={22} ry={11} fill={PAL.creamHi} opacity={0.9} />
    {/* Pack. */}
    <rect x={14} y={1004} width={292} height={118} rx={12} fill={PAL.navyEdge} stroke={PAL.ink} strokeWidth={4} />
    <rect x={14} y={1004} width={292} height={22} rx={10} fill={PAL.steelDark} />
    <rect x={22} y={1030} width={276} height={10} fill={PAL.navyDeep} opacity={0.6} />
    <rect x={44} y={1046} width={208} height={56} rx={4} fill={PAL.gold} stroke={PAL.ink} strokeWidth={3} />
    <text
      x={148}
      y={1092}
      textAnchor="middle"
      fontFamily={FONT_SMALL}
      fontWeight={700}
      fontSize={44}
      fill={PAL.ink}
    >
      18V
    </text>
    {/* Latch. */}
    <rect x={252} y={980} width={44} height={40} rx={6} fill={PAL.red} stroke={PAL.ink} strokeWidth={3} />
    <rect x={258} y={986} width={10} height={28} fill={PAL.redHi} />
  </g>
);

const Coils: React.FC<StackProps> = ({spread}) => (
  <g transform={`translate(${26 * spread} 0)`}>
    {[300, 330, 360, 390].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={CY} rx={17} ry={116} fill="none" stroke={PAL.steelDark} strokeWidth={16} />
        <ellipse cx={x} cy={CY - 2} rx={15} ry={110} fill="none" stroke={PAL.steel} strokeWidth={10} />
        <ellipse cx={x} cy={CY - 6} rx={11} ry={100} fill="none" stroke={PAL.steelBright} strokeWidth={4} />
      </g>
    ))}
  </g>
);

const Collar: React.FC<StackProps> = ({spread}) => (
  <g transform={`translate(${42 * spread} 0)`}>
    <ellipse cx={410} cy={CY} rx={34} ry={128} fill={PAL.gold} stroke={PAL.ink} strokeWidth={3} />
    <rect x={410} y={CY - 128} width={56} height={256} fill={PAL.gold} />
    <line x1={410} y1={CY - 128} x2={466} y2={CY - 128} stroke={PAL.ink} strokeWidth={3} />
    <line x1={410} y1={CY + 128} x2={466} y2={CY + 128} stroke={PAL.ink} strokeWidth={3} />
    <rect x={414} y={CY - 116} width={48} height={16} fill={PAL.goldHi} opacity={0.7} />
    <ellipse cx={466} cy={CY} rx={34} ry={128} fill={PAL.gold} stroke={PAL.goldDark} strokeWidth={3} />
    {[
      {v: 5, y: 402},
      {v: 4, y: 442},
      {v: 3, y: 482},
      {v: 2, y: 522},
      {v: 1, y: 562},
      {v: 6, y: 602},
    ].map((n) => (
      <text
        key={n.v}
        x={438}
        y={n.y}
        textAnchor="middle"
        fontFamily={FONT_SMALL}
        fontWeight={700}
        fontSize={30}
        fill={PAL.ink}
      >
        {n.v}
      </text>
    ))}
  </g>
);

const Plate: React.FC<StackProps> = ({spread}) => (
  <g transform={`translate(${56 * spread} 0)`}>
    <ellipse cx={506} cy={CY} rx={64} ry={134} fill={PAL.navyEdge} stroke={PAL.ink} strokeWidth={4} />
    <ellipse cx={506} cy={CY} rx={46} ry={104} fill={PAL.navyDeep} />
    <ellipse cx={506} cy={CY} rx={46} ry={104} fill="none" stroke={PAL.copper} strokeWidth={12} />
    <ellipse cx={506} cy={CY} rx={64} ry={134} fill="none" stroke={PAL.steelDark} strokeWidth={12} opacity={0.8} />
  </g>
);

/** Chuck: copper ring, three jaws, bit. */
const ChuckStack: React.FC<StackProps> = ({spread}) => (
  <g transform={`translate(${60 * spread} 0)`}>
    <ellipse cx={566} cy={CY} rx={30} ry={104} fill="none" stroke={PAL.copper} strokeWidth={16} />
    <ellipse cx={566} cy={CY} rx={30} ry={104} fill="none" stroke={PAL.ink} strokeWidth={3} opacity={0.5} />
    {[-46, 4, 54].map((dy, i) => (
      <g key={dy} transform={`rotate(${dy * 0.18} 566 ${CY})`}>
        <line
          x1={572}
          y1={CY + dy}
          x2={628 + 26 * spread}
          y2={CY + dy * 1.5}
          stroke={PAL.ink}
          strokeWidth={30}
          strokeLinecap="round"
        />
        <line
          x1={572}
          y1={CY + dy}
          x2={628 + 26 * spread}
          y2={CY + dy * 1.5}
          stroke={i === 1 ? PAL.steelBright : PAL.steel}
          strokeWidth={25}
          strokeLinecap="round"
        />
      </g>
    ))}
    <polygon
      points={`596,${CY - 16} 652,${CY - 8} 668,${CY - 2} 668,${CY + 6} 652,${CY + 10} 596,${CY + 14}`}
      fill={PAL.steelBright}
      stroke={PAL.ink}
      strokeWidth={3}
    />
    <line x1={600} y1={CY + 11} x2={660} y2={CY + 8} stroke={PAL.steelDark} strokeWidth={4} opacity={0.7} />
  </g>
);

export const DrillFull: React.FC<{spread: number}> = ({spread}) => (
  <g>
    <Battery />
    <Grip />
    <Head />
    <Motor />
    <Coils spread={spread} />
    <Collar spread={spread} />
    <Plate spread={spread} />
    <ChuckStack spread={spread} />
  </g>
);
