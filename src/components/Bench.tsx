'use client';

import { useTacticoStore } from '@/lib/store';
import { TEAMS } from '@/lib/data';
import { gkKit } from '@/lib/jersey';
import BenchCard from './BenchCard';

export default function Bench() {
  const { team, bench } = useTacticoStore();
  const squad = TEAMS[team].players;
  const kit = TEAMS[team].kit;

  return (
    <div className="bg-white px-3 py-2 flex-shrink-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold tracking-[.04em] text-[#737373]">Bench</span>
        <span className="text-[11px] font-normal text-[#a3a3a3]">{bench.length} players</span>
      </div>
      <div
        className="flex gap-2 min-h-[90px] py-1 px-0.5 overflow-x-scroll overflow-y-visible items-start flex-nowrap"
        style={{
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-x',
          scrollbarWidth: 'none',
        }}
      >
        {bench.map(idx => {
          const p = squad[idx];
          const uk = p.pos === 'GK' ? gkKit(kit) : kit;
          return (
            <BenchCard
              key={idx}
              pos={p.pos}
              name={p.name}
              num={p.n}
              kit={uk}
              benchIdx={idx}
            />
          );
        })}
      </div>
    </div>
  );
}
