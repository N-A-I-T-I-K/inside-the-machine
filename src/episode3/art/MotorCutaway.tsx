import React from 'react';
import {FONT_SMALL, PAL} from '../../template/theme';
import {Callout} from '../../template/Callout';
import {SvgGlow} from './primitives';

/**
 * Scene 2 (frames 120-239): the motor, cut away inside the drill's round
 * housing. Four copper coils sit on the stator yoke, the red/blue bar magnet
 * rides a silver shaft in the middle, and dotted field lines sweep the gap.
 *
 * Measured off the pack: the bar sweeps 0 deg (f009, t=4.0) to -54 deg
 * (f010, t=4.5) to -4 deg (f013, t=6.0) and parks there. The stator shoes
 * (red N, blue S) sit on the top/bottom coils until t=4.5, then on the
 * left/right coils, and they swap polarity at t=6.0 -- that swap is the beat.
 * `COIL` and `MAGNET` are leader-line callouts, not sub-banners.
 */

const CX = 390;
const CY = 648;
const R_RIM = 240;
const R_IN = 212;

const MX = 390;
const MY = 670;
const RCT = 182; // top/bottom coil distance
const RCH = 182; // left/right coil distance
const SH = {x: 388, y: 682};

const BLUE = '#4E77D8';
const BLUE_DK = '#3457B0';

/** Scene 2 covers frames 120-239 (4-8 s). */
export const SCENE2_END = 240;

const ease = (t: number): number => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** Bar angle in degrees, red end left at 0. Keys are the measured samples. */
const ANGLE_KEYS: ReadonlyArray<readonly [number, number]> = [
  [120, 0],
  [135, -54],
  [150, -40],
  [180, -4],
  [210, 3],
  [224, 176],
  [239, 178],
];

const angleAt = (frame: number): number => {
  if (frame <= ANGLE_KEYS[0][0]) {
    return ANGLE_KEYS[0][1];
  }
  for (let i = 1; i < ANGLE_KEYS.length; i++) {
    const [f1, v1] = ANGLE_KEYS[i];
    if (frame <= f1) {
      const [f0, v0] = ANGLE_KEYS[i - 1];
      return v0 + (v1 - v0) * ease((frame - f0) / (f1 - f0));
    }
  }
  return ANGLE_KEYS[ANGLE_KEYS.length - 1][1];
};

/** Pole shoes live on the top/bottom coils first, then the left/right pair. */
const horizontalPoles = (frame: number): boolean => frame >= 146;
/** Polarity flips on the t=6 s beat, then again at the half-turn (f016). */
const swapped = (frame: number): boolean => frame >= 180 && frame < 217;

/** Camera push at the t=6 s beat; starts a beat early so frame 180 is in. */
const zoomAt = (frame: number): number => (frame < 172 ? 1 : 1 + 0.13 * ease((frame - 172) / 10));

const text = (value: string, x: number, y: number, size: number, fill: string): React.ReactNode => (
  <g>
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={FONT_SMALL}
      fontWeight={700}
      fontSize={size}
      fill="none"
      stroke={PAL.ink}
      strokeWidth={6}
      strokeLinejoin="round"
    >
      {value}
    </text>
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={FONT_SMALL}
      fontWeight={700}
      fontSize={size}
      fill={fill}
    >
      {value}
    </text>
  </g>
);

const Body: React.FC = () => (
  <g>
    <polygon
      points="-40,360 110,314 300,300 470,306 560,348 638,440 668,570 670,740 648,844 590,924 520,970 480,1060 458,1300 -40,1300"
      fill={PAL.gold}
    />
    <polygon
      points="-40,360 110,314 300,300 470,306 560,348 638,440 668,570 668,606 636,470 552,384 468,336 300,330 110,344 -40,392"
      fill={PAL.goldHi}
    />
    <polygon
      points="480,1060 520,970 590,924 648,844 670,740 670,1300 458,1300"
      fill={PAL.goldDeep}
      opacity={0.5}
    />

    {/* Vent and nameplate. */}
    <ellipse cx={132} cy={520} rx={44} ry={26} fill={PAL.navyDeep} stroke={PAL.ink} strokeWidth={2} />
    <ellipse cx={126} cy={514} rx={22} ry={10} fill={PAL.navyPanel} />
    <polygon points="-40,596 128,578 128,704 -40,726" fill="#141C3A" stroke={PAL.cream} strokeWidth={2} />
    <text x={4} y={626} fontFamily={FONT_SMALL} fontWeight={700} fontSize={19} fill={PAL.goldHi}>
      ENGINEERED
    </text>
    <text x={4} y={652} fontFamily={FONT_SMALL} fontWeight={700} fontSize={19} fill={PAL.goldHi}>
      WITHIN 1
    </text>
    <rect x={4} y={664} width={100} height={5} fill={PAL.goldDeep} />

    {/* Grip, trigger and the rubber pad at the heel. */}
    <rect x={250} y={986} width={100} height={318} fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={3} />
    <rect x={264} y={1000} width={10} height={278} fill={PAL.steelOff} opacity={0.7} />
    <rect x={338} y={1006} width={98} height={214} rx={8} fill={PAL.red} stroke={PAL.ink} strokeWidth={3} />
    <rect x={348} y={1012} width={18} height={192} fill={PAL.redHi} />
    <rect x={176} y={1128} width={72} height={140} rx={26} fill={PAL.navyEdge} stroke={PAL.ink} strokeWidth={3} />

    {/* Red screw emblem on the housing edge. */}
    <g transform={`translate(600 856)`}>
      <circle r={34} fill={PAL.red} stroke={PAL.ink} strokeWidth={3} />
      <circle r={26} fill={PAL.redHi} opacity={0.35} />
      <line x1={-17} y1={-17} x2={17} y2={17} stroke={PAL.cream} strokeWidth={9} />
      <line x1={-17} y1={17} x2={17} y2={-17} stroke={PAL.redHi} strokeWidth={4} opacity={0.6} />
      <circle r={7} fill={PAL.ink} opacity={0.55} />
    </g>
  </g>
);

const Coil: React.FC<{x: number; y: number; w: number; h: number; vertical?: boolean}> = ({
  x,
  y,
  w,
  h,
  vertical = false,
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={12} fill={PAL.brownDeep} stroke={PAL.ink} strokeWidth={3} />
    <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx={10} fill={PAL.orange} />
    <rect x={x + 3} y={y + 3} width={w - 6} height={12} rx={6} fill="#F0A040" opacity={0.85} />
    {Array.from({length: 4}).map((_, i) =>
      vertical ? (
        <rect
          key={i}
          x={x + 18 + i * ((w - 30) / 3)}
          y={y + 10}
          width={3}
          height={h - 20}
          fill={PAL.brownNight}
          opacity={0.5}
        />
      ) : (
        <rect
          key={i}
          x={x + 10}
          y={y + 18 + i * ((h - 30) / 3)}
          width={w - 20}
          height={3}
          fill={PAL.brownNight}
          opacity={0.5}
        />
      ),
    )}
  </g>
);

/** Coloured pole shoe: the plate that carries the N or S stamp. */
const Shoe: React.FC<{x: number; y: number; w: number; h: number; pole: 'N' | 'S'}> = ({
  x,
  y,
  w,
  h,
  pole,
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={8}
      fill={pole === 'N' ? PAL.red : BLUE}
      stroke={PAL.ink}
      strokeWidth={3}
    />
    <rect
      x={x + 6}
      y={y + 5}
      width={w - 12}
      height={6}
      fill={pole === 'N' ? PAL.redHi : '#7C9BE8'}
      opacity={0.75}
    />
  </g>
);

const PoleBadge: React.FC<{x: number; y: number; n: 'N' | 'S'}> = ({x, y, n}) => (
  <g>
    <circle cx={x} cy={y} r={27} fill={PAL.ink} />
    <circle cx={x} cy={y} r={24} fill={n === 'N' ? PAL.red : BLUE} />
    <circle cx={x} cy={y} r={19} fill="none" stroke={PAL.white} strokeWidth={2} opacity={0.4} />
    {text(n, x, y + 1, 28, PAL.cream)}
  </g>
);

const Rotor: React.FC<{angle: number}> = ({angle}) => (
  <g transform={`translate(${SH.x} ${SH.y}) rotate(${angle})`}>
    {/* Back plate, so the bar reads as a solid block. */}
    <polygon points="-176,-66 176,-66 202,-96 -202,-96" fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={3} />
    <polygon points="-176,-66 -176,66 -202,96 -202,-96" fill="#2A3150" stroke={PAL.ink} strokeWidth={3} />

    <rect x={-176} y={-66} width={176} height={132} fill={PAL.red} stroke={PAL.ink} strokeWidth={3} />
    <rect x={0} y={-66} width={176} height={132} fill={BLUE} stroke={PAL.ink} strokeWidth={3} />
    <rect x={-172} y={-62} width={168} height={12} fill={PAL.redHi} opacity={0.75} />
    <rect x={4} y={-62} width={168} height={12} fill="#7C9BE8" opacity={0.75} />
    <rect x={-172} y={50} width={168} height={12} fill={PAL.ink} opacity={0.22} />
    <rect x={4} y={50} width={168} height={12} fill={BLUE_DK} opacity={0.5} />
    <rect x={-4} y={-66} width={8} height={132} fill={PAL.ink} opacity={0.55} />

    {/* Chrome end caps. */}
    <rect x={-184} y={-66} width={10} height={132} fill={PAL.steelBright} stroke={PAL.ink} strokeWidth={2} />
    <rect x={174} y={-66} width={10} height={132} fill={PAL.steelBright} stroke={PAL.ink} strokeWidth={2} />

    {/* Letters stay upright while the bar turns. */}
    <g transform={`rotate(${-angle} -88 0)`}>{text('N', -88, 2, 66, PAL.cream)}</g>
    <g transform={`rotate(${-angle} 88 0)`}>{text('S', 88, 2, 66, PAL.cream)}</g>
  </g>
);

const FieldLines: React.FC<{angle: number}> = ({angle}) => (
  <g
    transform={`rotate(${angle * 0.4} ${SH.x} ${SH.y})`}
    fill="none"
    stroke={PAL.white}
    strokeWidth={3}
    strokeDasharray="2 10"
    opacity={0.42}
  >
    <circle cx={SH.x} cy={SH.y} r={146} />
    <circle cx={SH.x} cy={SH.y} r={176} />
    {[40, 140, 220, 320].map((a) => {
      const r = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={Math.round(SH.x + Math.cos(r) * 96)}
          y1={Math.round(SH.y + Math.sin(r) * 96)}
          x2={Math.round(SH.x + Math.cos(r) * 194)}
          y2={Math.round(SH.y + Math.sin(r) * 194)}
        />
      );
    })}
  </g>
);

export const MotorCutaway: React.FC<{frame: number}> = ({frame}) => {
  const angle = angleAt(frame);
  const horiz = horizontalPoles(frame);
  const flip = swapped(frame);
  const z = zoomAt(frame);
  const tx = CX - CX * z;
  const ty = CY - CY * z;

  const topPole: 'N' | 'S' = flip ? 'S' : 'N';
  const leftPole: 'N' | 'S' = flip ? 'S' : 'N';

  const coilTop = {x: MX - 95, y: MY - RCT - 32, w: 190, h: 64};
  const coilBot = {x: MX - 95, y: MY + RCT - 32, w: 190, h: 64};
  const coilLft = {x: MX - RCH - 32, y: MY - 95, w: 64, h: 190};
  const coilRgt = {x: MX + RCH - 32, y: MY - 95, w: 64, h: 190};

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={720} height={1280} shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="motor-window">
            <circle cx={CX} cy={CY} r={R_IN} />
          </clipPath>
        </defs>

        <g transform={`translate(${tx} ${ty}) scale(${z})`}>
          <Body />

          {/* Housing window and the steel yoke the coils sit on. */}
          <circle cx={CX} cy={CY} r={R_RIM} fill={PAL.steel} stroke={PAL.ink} strokeWidth={4} />
          <circle cx={CX} cy={CY} r={R_RIM - 7} fill="none" stroke={PAL.steelBright} strokeWidth={7} opacity={0.55} />
          <circle cx={CX} cy={CY} r={R_IN} fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={3} />
          <circle cx={CX} cy={CY} r={R_IN - 12} fill={PAL.steel} />
          <circle cx={CX} cy={CY} r={158} fill="#0A1430" stroke={PAL.ink} strokeWidth={3} />

          <g clipPath="url(#motor-window)">
            <FieldLines angle={angle} />

            <Coil {...coilTop} />
            <Coil {...coilBot} />
            <Coil {...coilLft} vertical />
            <Coil {...coilRgt} vertical />

            {/* Baked bloom on the coils. */}
            <SvgGlow id="coil-glow-t" x={MX} y={MY - RCT} r={104} opacity={0.2} />
            <SvgGlow id="coil-glow-b" x={MX} y={MY + RCT} r={104} opacity={0.2} />
            <SvgGlow id="coil-glow-l" x={MX - RCH} y={MY} r={104} opacity={0.2} />
            <SvgGlow id="coil-glow-r" x={MX + RCH} y={MY} r={104} opacity={0.2} />

            {/* Pole shoes ride in front of the live pair of coils. */}
            {horiz ? (
              <>
                <Shoe x={MX - RCH + 32} y={MY - 108} w={30} h={216} pole={leftPole} />
                <Shoe x={MX + RCH - 62} y={MY - 108} w={30} h={216} pole={leftPole === 'N' ? 'S' : 'N'} />
              </>
            ) : (
              <>
                <Shoe x={MX - 108} y={MY - RCT + 18} w={216} h={30} pole={topPole} />
                <Shoe x={MX - 108} y={MY + RCT - 62} w={216} h={30} pole={topPole === 'N' ? 'S' : 'N'} />
              </>
            )}

            <Rotor angle={angle} />

            {/* Shaft. */}
            <circle cx={SH.x} cy={SH.y} r={54} fill={PAL.steel} stroke={PAL.ink} strokeWidth={4} />
            <circle cx={SH.x} cy={SH.y} r={42} fill={PAL.steelBright} />
            <ellipse cx={SH.x - 12} cy={SH.y - 16} rx={17} ry={11} fill={PAL.white} opacity={0.85} />
            <ellipse cx={SH.x + 8} cy={SH.y + 14} rx={20} ry={14} fill={PAL.steelDark} opacity={0.35} />
            <circle cx={SH.x} cy={SH.y} r={16} fill={PAL.steelDark} />
            <rect x={SH.x - 15} y={SH.y - 2} width={30} height={5} fill={PAL.navyDeep} />

            {/* Stator poles, stamped on the live coils. */}
            {horiz ? (
              <>
                <PoleBadge x={MX - RCH} y={MY} n={leftPole} />
                <PoleBadge x={MX + RCH} y={MY} n={leftPole === 'N' ? 'S' : 'N'} />
              </>
            ) : (
              <>
                <PoleBadge x={MX} y={MY - RCT} n={topPole} />
                <PoleBadge x={MX} y={MY + RCT} n={topPole === 'N' ? 'S' : 'N'} />
              </>
            )}
          </g>

          {/* Rim highlight over the clipped motor, so the glass edge stays crisp. */}
          <circle cx={CX} cy={CY} r={R_IN} fill="none" stroke={PAL.ink} strokeWidth={4} />
        </g>
      </svg>

      {frame >= 135 && frame < 180 ? (
        <Callout
          x={(MX + RCH) * z + tx}
          y={(MY + 30) * z + ty}
          label="COIL"
          tag={{x: 540, y: 404}}
        />
      ) : null}
      {frame >= 150 && frame < 180 ? (
        <Callout
          x={SH.x * z + tx}
          y={SH.y * z + ty}
          label="MAGNET"
          tag={{x: 18, y: 892}}
        />
      ) : null}
    </div>
  );
};
