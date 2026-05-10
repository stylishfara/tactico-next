import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 3D mini pitch projection
const MP = { tw: 92, bw: 154, top: 12, bot: 206, cx: 82 };

export function proj3d(fx: number, fy: number): { x: number; y: number } {
  const t = fy / 100;
  const y = MP.top + (MP.bot - MP.top) * t;
  const hw = MP.tw / 2 + (MP.bw / 2 - MP.tw / 2) * t;
  return {
    x: +(MP.cx + (fx / 100 - 0.5) * hw * 2).toFixed(2),
    y: +y.toFixed(2),
  };
}
