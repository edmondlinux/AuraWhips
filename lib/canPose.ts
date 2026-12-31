/*
 * Where the 3D can is facing. HomeMotion writes it, Can3D draws it. Kept outside React
 * because it changes on every frame. Angles are in radians.
 */
export const canPose = {
  /** Turned by scrolling. */
  spin: 0,
  tip: 0,
  /** Turned by the mouse. */
  leanX: 0,
  leanY: 0,
  /** True while the 3D can is on screen in place of the still image. */
  live: false,
};

let draw: (() => void) | null = null;

/** Ask for a new frame. Does nothing until the 3D can has loaded. */
export const drawCan = () => draw?.();

export function onDrawCan(callback: (() => void) | null) {
  draw = callback;
}
