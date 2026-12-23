import type { Marks } from "@/lib/blog";

export const WIDTH = 88;
export const HEIGHT = 22;
const GAP = 1.1;

type Shape = { x: number; y: number; width: number; height: number; filled: boolean };

/** Where each bar or square of a cover's drawing goes. */
export function shapes(marks: Marks): Shape[] {
  if ("bars" in marks) {
    const most = Math.max(...marks.bars);
    return marks.bars.map((value, i) => {
      const height = Math.max(0.9, (value / most) * HEIGHT);
      return { x: i * (8 + GAP), y: HEIGHT - height, width: 8, height, filled: true };
    });
  }
  const { squares, columns, filled, skip = 0 } = marks;
  const rows = Math.ceil((squares + skip) / columns);
  const size = Math.min(10, (HEIGHT - (rows - 1) * GAP) / rows);
  return Array.from({ length: squares }, (_, i) => ({
    x: ((i + skip) % columns) * (size + GAP),
    y: Math.floor((i + skip) / columns) * (size + GAP),
    width: size,
    height: size,
    filled: filled.includes(i + 1),
  }));
}
