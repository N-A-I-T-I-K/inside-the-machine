import React from 'react';
import {C} from './palette';
import {asPoints, box, BoxFaces, MapPt, ring, U} from './iso';
import {ORIGIN} from './grid';

type CubeProps = {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  top: string;
  right: string;
  left: string;
  map: MapPt;
  stroke?: string;
};

const Cube: React.FC<CubeProps> = ({x, y, z, w, d, h, top, right, left, map, stroke}) => {
  const f: BoxFaces = box(x, y, z, w, d, h, U, map);
  return (
    <>
      <polygon points={f.left} fill={left} stroke={stroke} />
      <polygon points={f.right} fill={right} stroke={stroke} />
      <polygon points={f.top} fill={top} stroke={stroke} />
    </>
  );
};

/** A flat quad on a horizontal plane, used for engravings and cell pixels. */
const Flat: React.FC<{
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  fill: string;
  map: MapPt;
}> = ({x, y, z, w, d, fill, map}) => (
  <polygon
    points={asPoints(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y + d, z],
        [x, y + d, z],
      ],
      U,
      map,
    )}
    fill={fill}
  />
);

/* ---- model -------------------------------------------------------------
   World units. Board 18 wide, package 10, die 4.6, core 2.05.
   The 26-wide board used to overflow the 720 frame at 1x, which turned every
   push-in into flat green. Do not grow these without checking the home shot.
------------------------------------------------------------------------- */

const BOARD = {s: 9, h: 1.2};
const PKG = {s: 5, h: 2.2, z: BOARD.h};
const LID = {s: 4.3, h: 0.25, z: PKG.z + PKG.h};
const DIE = {s: 2.3, h: 0.45, z: BOARD.h};
const CORE = {s: 2.05, h: 0.12, z: DIE.z + DIE.h};
const CELL_Z = CORE.z + CORE.h;

const CORES: [number, number][] = [
  [-2.15, -2.15],
  [0.1, -2.15],
  [-2.15, 0.1],
  [0.1, 0.1],
];

const PINS = Array.from({length: 9}, (_, i) => -4.4 + i * 1.1);

export const Cpu: React.FC<{explode: number; frame: number; map: MapPt; zoom: number}> = ({
  explode,
  frame,
  map,
  zoom,
}) => {
  // Lifted in world units and scaled by zoom, so the lid always clears the
  // lens. A fixed lift still hangs over the camera at 9x.
  const L = explode * 5 * zoom;

  const cells: React.ReactNode[] = [];
  CORES.forEach(([cx, cy], ci) => {
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        const on = (i * 7 + j * 13 + Math.floor(frame / 3) + ci * 5) % 11 < 3;
        cells.push(
          <Flat
            key={`c${ci}-${i}-${j}`}
            x={cx + 0.06 + i * 0.215}
            y={cy + 0.06 + j * 0.215}
            z={CELL_Z}
            w={0.17}
            d={0.17}
            fill={on ? C.core : C.coreOff}
            map={map}
          />,
        );
      }
    }
  });

  return (
    <g>
      {/* studio platform, drawn as a staircase ring */}
      <polygon points={ring(ORIGIN.x, ORIGIN.y + 54, 300, 172, 96, map)} fill="#0a0d12" />
      <polygon
        points={ring(ORIGIN.x, ORIGIN.y + 54, 272, 155, 96, map)}
        fill="none"
        stroke={C.line}
        strokeWidth={2}
      />
      <polygon
        points={ring(ORIGIN.x, ORIGIN.y + 54, 205, 118, 96, map)}
        fill="none"
        stroke={C.line}
        strokeWidth={2}
        opacity={0.55}
      />

      {/* circuit board */}
      <Cube map={map} x={-BOARD.s} y={-BOARD.s} z={0} w={BOARD.s * 2} d={BOARD.s * 2} h={BOARD.h} top={C.pcb} right={C.pcbSide} left={C.pcbDark} />

      {/* die, sitting in the package cavity */}
      <Cube map={map} x={-DIE.s} y={-DIE.s} z={DIE.z} w={DIE.s * 2} d={DIE.s * 2} h={DIE.h} top={C.dieHi} right={C.die} left="#171d25" />

      {/* four cores */}
      {CORES.map(([cx, cy], i) => (
        <Cube key={i} map={map} x={cx} y={cy} z={CORE.z} w={CORE.s} d={CORE.s} h={CORE.h} top="#0a2a22" right={C.coreOff} left={C.coreOff} />
      ))}

      {cells}

      {/* package + pins float away when exploded */}
      {PINS.map((t, i) => (
        <React.Fragment key={i}>
          <Cube map={map} x={t} y={-5.35} z={0.2 + L} w={0.5} d={0.55} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
          <Cube map={map} x={t} y={4.8} z={0.2 + L} w={0.5} d={0.55} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
          <Cube map={map} x={-5.35} y={t} z={0.2 + L} w={0.55} d={0.5} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
          <Cube map={map} x={4.8} y={t} z={0.2 + L} w={0.55} d={0.5} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
        </React.Fragment>
      ))}

      <Cube map={map} x={-PKG.s} y={-PKG.s} z={PKG.z + L} w={PKG.s * 2} d={PKG.s * 2} h={PKG.h} top={C.pkgTop} right={C.pkgRight} left={C.pkgLeft} />
      <Cube map={map} x={-LID.s} y={-LID.s} z={LID.z + L} w={LID.s * 2} d={LID.s * 2} h={LID.h} top="#8d97a6" right={C.pkgRight} left={C.pkgLeft} />

      {/* lid detail: bevel, engraved block, corner notch */}
      <Flat map={map} x={-LID.s + 0.35} y={-LID.s + 0.35} z={LID.z + L + LID.h} w={LID.s * 2 - 0.7} d={0.16} fill="#9aa4b2" />
      <Flat map={map} x={-LID.s + 0.35} y={LID.s - 0.51} z={LID.z + L + LID.h} w={LID.s * 2 - 0.7} d={0.16} fill="#6f7a89" />
      <Flat map={map} x={-LID.s + 0.35} y={-LID.s + 0.35} z={LID.z + L + LID.h} w={0.16} d={LID.s * 2 - 0.7} fill="#9aa4b2" />
      <Flat map={map} x={LID.s - 0.51} y={-LID.s + 0.35} z={LID.z + L + LID.h} w={0.16} d={LID.s * 2 - 0.7} fill="#6f7a89" />

      <Flat map={map} x={-1.5} y={-0.9} z={LID.z + L + LID.h} w={3.0} d={0.42} fill="#5f6a78" />
      <Flat map={map} x={-1.5} y={-0.1} z={LID.z + L + LID.h} w={2.1} d={0.24} fill="#6d7887" />
      <Flat map={map} x={-1.5} y={0.32} z={LID.z + L + LID.h} w={2.7} d={0.18} fill="#6d7887" />

      {/* corner notch */}
      <Flat map={map} x={-LID.s} y={-LID.s} z={LID.z + L + LID.h} w={0.7} d={0.7} fill="#3b434f" />
    </g>
  );
};
