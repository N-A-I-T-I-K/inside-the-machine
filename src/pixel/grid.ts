export const PX = 10;
export const COLS = 54;
export const ROWS = 96;
export const W = COLS * PX;
export const H = ROWS * PX;

export type Rect = {
  x: number;
  y: number;
  w: number;
  h: number;
  c: string;
  o?: number;
};

/** Grid rect -> absolute CSS box. Everything is chunky by design. */
export const box = (r: Rect) => ({
  left: r.x * PX,
  top: r.y * PX,
  width: r.w * PX,
  height: r.h * PX,
  background: r.c,
  opacity: r.o ?? 1,
});
