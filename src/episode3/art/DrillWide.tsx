import React from 'react';
import {FONT_BANNER, PAL} from '../../template/theme';
import {DrillModel, drillCamAt} from './model/DrillModel';
import {ArcSparks, Rivet, SparkField, SvgGlow} from './primitives';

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

/** The shared model, tip on the contact, at its measured reference scale. */
const DRILL_TIP = {x: 560, y: CONTACT.y};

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

          {/* Drill: the shared model, authored in this shot's local space. */}
          <DrillModel frame={frame} cam={drillCamAt(frame, DRILL_TIP, {zoom: 1})} />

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
