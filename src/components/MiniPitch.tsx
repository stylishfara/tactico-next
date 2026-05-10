'use client';

import { FORMATIONS } from '@/lib/data';
import { proj3d } from '@/lib/utils';

interface MiniPitchProps {
  formation: string;
}

const MP = { tw: 92, bw: 154, top: 12, bot: 206, cx: 82 };

export default function MiniPitch({ formation }: MiniPitchProps) {
  const pos = FORMATIONS[formation];
  const { cx, tw, bw, top, bot } = MP;
  const tl = cx - tw / 2, tr = cx + tw / 2, bl = cx - bw / 2, br = cx + bw / 2;
  const outline = `M${tl},${top} L${tr},${top} L${br},${bot} L${bl},${bot} Z`;

  const hw1 = proj3d(0, 50);
  const hw2 = proj3d(100, 50);
  const ctr = proj3d(50, 50);
  const circHw = (bw - tw) / 2 * 0.5 + tw / 2 * 0.17;

  const tpa1 = proj3d(21, 0), tpa2 = proj3d(79, 0), tpa3 = proj3d(79, 13.5), tpa4 = proj3d(21, 13.5);
  const bpa1 = proj3d(21, 86.5), bpa2 = proj3d(79, 86.5), bpa3 = proj3d(79, 100), bpa4 = proj3d(21, 100);

  function q(a: {x:number;y:number}, b: {x:number;y:number}, c: {x:number;y:number}, d: {x:number;y:number}) {
    return `M${a.x},${a.y} L${b.x},${b.y} L${c.x},${c.y} L${d.x},${d.y} Z`;
  }

  const S = 'rgba(255,255,255,.42)';

  return (
    <svg viewBox="0 0 164 218" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', display: 'block' }}>
      <defs>
        <pattern id="mps" x="0" y="0" width="164" height="36" patternUnits="userSpaceOnUse">
          <rect width="164" height="18" fill="#28592288"/>
          <rect y="18" width="164" height="18" fill="#2b5f2588"/>
        </pattern>
        <clipPath id="mpclip">
          <path d={outline}/>
        </clipPath>
      </defs>
      <rect width="164" height="218" fill="#1e4a1a"/>
      <path d={outline} fill="url(#mps)"/>
      <g stroke={S} strokeWidth="1" fill="none" clipPath="url(#mpclip)">
        <path d={outline}/>
        <line x1={hw1.x} y1={hw1.y} x2={hw2.x} y2={hw2.y}/>
        <ellipse cx={ctr.x} cy={ctr.y} rx={circHw.toFixed(1)} ry="7"/>
        <path d={q(tpa1, tpa2, tpa3, tpa4)}/>
        <path d={q(bpa1, bpa2, bpa3, bpa4)}/>
      </g>
      {pos.map((p) => {
        const pt = proj3d(p.x, p.y);
        const r = 3.2 + 2.4 * (p.y / 100);
        return (
          <circle
            key={p.id}
            cx={pt.x}
            cy={pt.y}
            r={r.toFixed(1)}
            fill={p.role === 'GK' ? '#f59e0b' : 'white'}
            opacity="0.9"
          />
        );
      })}
    </svg>
  );
}
