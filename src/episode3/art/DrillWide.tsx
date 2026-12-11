import React from 'react';
import {FONT_BANNER, FONT_SMALL, PAL} from '../../template/theme';
import {ArcSparks, Rivet, SparkField, SvgGlow, hash} from './primitives';

/**
 * 0-0.5 s: the whole drill in 3/4 view, driving a screw into the riveted golden
 * girder. Brown concentric rings sit behind the contact; the drill is drawn in
 * front of the girder so the bit reads as entering it.
 *
 * `cam` is the JS camera (never an SVG viewBox): it maps the world point
 * (wx, wy) to screen (sx, sy) at `z`x. Scene 1 uses it to punch in for the
 * medium shot without redrawing the drill.
 */

const CONTACT = {x: 556, y: 466};

export type Cam = {z: number; wx: number; wy: number; sx: number; sy: number};
const IDENTITY: Cam = {z: 1, wx: 0, wy: 0, sx: 0, sy: 0};

const Gear: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => {
  const teeth: React.ReactNode[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const tx = Math.round(x + Math.cos(a) * (r + 8) - 8);
    const ty = Math.round(y + Math.sin(a) * (r + 8) - 8);
    teeth.push(
      <rect key={i} x={tx} y={ty} width={16} height={16} fill={PAL.goldDark} stroke={PAL.ink} strokeWidth={2} />,
    );
  }
  return (
    <g>
      {teeth}
      <circle cx={x} cy={y} r={r} fill={PAL.goldDark} stroke={PAL.ink} strokeWidth={3} />
      <circle cx={x} cy={y} r={Math.round(r * 0.7)} fill={PAL.goldDeep} />
      <circle cx={x} cy={y} r={Math.round(r * 0.3)} fill={PAL.navyDeep} stroke={PAL.gold} strokeWidth={3} />
    </g>
  );
};

export const DrillWide: React.FC<{frame: number; cam?: Cam}> = ({frame, cam = IDENTITY}) => {
  /* High rpm: a 1 px idle shake, deterministic per frame. */
  const jitter = ((hash(frame, 7) >>> 4) % 3) - 1;
  const tx = cam.sx - cam.wx * cam.z;
  const ty = cam.sy - cam.wy * cam.z;

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(820px 640px at 82% 36%, rgba(190,102,38,0.30), transparent 62%)',
        }}
      />

      <svg width={720} height={1280} shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${tx} ${ty}) scale(${cam.z})`}>
          {/* Brown concentric rings around the contact point. */}
          <ellipse cx={600} cy={472} rx={436} ry={352} fill="none" stroke={PAL.brown} strokeWidth={30} opacity={0.42} />
          <ellipse cx={600} cy={472} rx={344} ry={276} fill="none" stroke={PAL.copper} strokeWidth={16} opacity={0.18} />
          <ellipse cx={600} cy={472} rx={258} ry={206} fill="none" stroke={PAL.brown} strokeWidth={22} opacity={0.4} />
          <ellipse cx={600} cy={472} rx={166} ry={132} fill="none" stroke={PAL.copper} strokeWidth={12} opacity={0.16} />

          {/* The bronze wall the girder is bolted to. */}
          <rect x={-60} y={-60} width={600} height={1400} fill={PAL.brownDeep} opacity={0.55} />

          {/* Golden girder. */}
          <rect x={508} y={-40} width={220} height={1360} fill={PAL.gold} />
          <rect x={508} y={-40} width={14} height={1360} fill={PAL.goldHi} />
          <rect x={522} y={-40} width={10} height={1360} fill={PAL.goldDeep} />
          <rect x={540} y={-40} width={8} height={1360} fill={PAL.goldDark} />
          <rect x={548} y={-40} width={10} height={1360} fill={PAL.goldDeep} />
          <rect x={558} y={-40} width={142} height={1360} fill={PAL.gold} />
          <rect x={700} y={-40} width={20} height={1360} fill={PAL.goldDeep} />
          <rect x={540} y={596} width={180} height={10} fill={PAL.goldDark} />

          <Gear x={716} y={26} r={86} />

          <Rivet x={574} y={70} r={13} />
          <Rivet x={574} y={250} r={13} />
          <Rivet x={574} y={430} r={13} />
          <Rivet x={574} y={590} r={13} />
          <Rivet x={688} y={38} r={11} />
          <Rivet x={688} y={214} r={11} />
          <Rivet x={688} y={386} r={11} />
          <Rivet x={688} y={548} r={11} />

          {/* The sign that fills the lower right of the wide shot. */}
          <rect x={548} y={640} width={180} height={680} fill={PAL.goldDeep} />
          <rect x={556} y={648} width={164} height={664} fill={PAL.navyDeep} stroke={PAL.gold} strokeWidth={8} />
          <rect x={566} y={658} width={144} height={644} fill={PAL.navyPanel} stroke={PAL.goldDeep} strokeWidth={2} />
          <text x={576} y={734} fontFamily={FONT_BANNER} fontSize={46} fill={PAL.goldHi}>
            FOLLOW
          </text>
          <rect x={566} y={752} width={150} height={36} fill={PAL.red} />
          <text x={576} y={779} fontFamily={FONT_BANNER} fontSize={22} fill={PAL.cream}>
            FOR MORE
          </text>
          <text x={576} y={864} fontFamily={FONT_BANNER} fontSize={40} fill={PAL.cream}>
            CONTENT
          </text>
          <text x={576} y={910} fontFamily={FONT_BANNER} fontSize={40} fill={PAL.cream}>
            LIKE THIS
          </text>
          <Rivet x={580} y={682} r={8} />
          <Rivet x={700} y={682} r={8} />
          <Rivet x={580} y={1258} r={8} />
          <Rivet x={700} y={1258} r={8} />

          {/* Drill. */}
          <g transform={`translate(0 ${jitter})`}>
            {/* Body. */}
            <polygon
              points="78,392 348,378 392,404 392,522 318,566 128,566 78,522"
              fill={PAL.gold}
              stroke={PAL.ink}
              strokeWidth={3}
            />
            <polygon points="86,400 344,386 386,408 386,420 86,434" fill={PAL.goldHi} />
            <polygon points="86,522 318,540 318,566 128,566 78,522" fill={PAL.goldDeep} />
            <polygon points="78,392 348,378 392,404 392,414 86,428 78,420" fill={PAL.goldHi} opacity={0.55} />

            {/* Motor cap on the left end. */}
            <ellipse cx={106} cy={474} rx={50} ry={76} fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={3} />
            <ellipse cx={106} cy={474} rx={40} ry={63} fill="none" stroke={PAL.steel} strokeWidth={5} opacity={0.55} />
            <ellipse cx={106} cy={474} rx={26} ry={44} fill={PAL.steelDark} />
            <circle cx={106} cy={474} r={12} fill={PAL.steel} />
            <rect x={92} y={404} width={6} height={140} fill={PAL.steelOff} opacity={0.7} />
            <rect x={112} y={400} width={6} height={148} fill={PAL.steelOff} opacity={0.7} />

            {/* Nameplate. */}
            <polygon points="88,404 288,392 288,454 88,466" fill="#141C3A" stroke={PAL.cream} strokeWidth={2} />
            <text x={102} y={434} fontFamily={FONT_SMALL} fontWeight={700} fontSize={14} fill={PAL.goldHi}>
              ENGINEERED
            </text>
            <text x={102} y={452} fontFamily={FONT_SMALL} fontWeight={700} fontSize={14} fill={PAL.goldHi}>
              WITHIN 1
            </text>

            {/* Chuck, torque collar, gear ring, cone, screw. */}
            <rect x={334} y={392} width={14} height={132} fill={PAL.red} />
            <rect x={348} y={392} width={60} height={132} fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={2} />
            {Array.from({length: 7}).map((_, i) => (
              <rect key={i} x={354 + i * 8} y={398} width={4} height={120} fill={PAL.steel} opacity={0.85} />
            ))}
            <rect x={408} y={384} width={54} height={148} fill={PAL.gold} stroke={PAL.ink} strokeWidth={2} />
            <rect x={412} y={388} width={10} height={140} fill={PAL.goldHi} />
            <rect x={420} y={402} width={16} height={8} fill={PAL.ink} />
            <rect x={420} y={434} width={16} height={8} fill={PAL.ink} />
            <rect x={420} y={466} width={16} height={8} fill={PAL.ink} />
            <ellipse cx={474} cy={458} rx={16} ry={80} fill={PAL.steel} stroke={PAL.ink} strokeWidth={2} />
            <polygon points="488,424 552,442 552,484 488,502" fill={PAL.steelBright} stroke={PAL.ink} strokeWidth={2} />
            <polygon points="488,486 552,484 552,502 488,502" fill={PAL.steelDark} />
            <rect x={548} y={452} width={22} height={26} fill={PAL.steel} stroke={PAL.ink} strokeWidth={2} />
            <rect x={550} y={462} width={20} height={5} fill={PAL.steelDark} />

            {/* Handle, trigger, battery. */}
            <polygon
              points="168,560 262,560 290,800 256,852 188,852 156,800"
              fill={PAL.steelDark}
              stroke={PAL.ink}
              strokeWidth={3}
            />
            <polygon points="230,562 262,562 290,800 258,844 240,844 220,800" fill={PAL.gold} />
            <rect x={264} y={594} width={30} height={74} rx={6} fill={PAL.red} stroke={PAL.ink} strokeWidth={2} />
            <rect x={268} y={600} width={8} height={60} fill={PAL.redHi} />
            <rect x={176} y={640} width={10} height={90} fill={PAL.steelOff} opacity={0.6} />
            <rect x={192} y={650} width={10} height={90} fill={PAL.steelOff} opacity={0.6} />

            <rect x={58} y={852} width={252} height={150} rx={8} fill={PAL.steelDark} stroke={PAL.ink} strokeWidth={3} />
            <rect x={70} y={840} width={228} height={16} fill={PAL.steel} stroke={PAL.ink} strokeWidth={2} />
            <rect x={118} y={890} width={128} height={70} fill={PAL.gold} stroke={PAL.ink} strokeWidth={2} />
            <text x={132} y={948} fontFamily={FONT_SMALL} fontWeight={700} fontSize={40} fill={PAL.ink}>
              18V
            </text>
            <rect x={258} y={832} width={36} height={14} fill={PAL.red} stroke={PAL.ink} strokeWidth={2} />
          </g>

          {/* Chips last, so they sit in front of the drill and girder. */}
          <SparkField frame={frame} x={CONTACT.x} y={CONTACT.y} count={18} spread={300} />
          <ArcSparks frame={frame} x={CONTACT.x} y={CONTACT.y} count={6} />

          <SvgGlow id="wide-glow" x={CONTACT.x} y={CONTACT.y} r={150} opacity={0.95} />
        </g>
      </svg>

      {/* Corner falloff keeps the eye on the contact. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 46%, transparent 42%, rgba(2,5,14,0.5) 100%)',
        }}
      />
    </div>
  );
};

/** Medium shot: the same drawing punched in on the head (f002). */
export const WIDE_MEDIUM: Cam = {z: 2.2, wx: 508, wy: 458, sx: 500, sy: 640};
