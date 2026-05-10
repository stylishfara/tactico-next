'use client';

import { useTacticoStore } from '@/lib/store';
import { TEAMS } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function SquadPanel() {
  const { team, lineup, dropFromBench } = useTacticoStore();
  const squad = TEAMS[team].players;

  const used = new Set(lineup.map(l => l.playerIdx).filter((x): x is number => x !== null));

  const onDragStart = (e: React.DragEvent, idx: number) => {
    e.dataTransfer.setData('benchIdx', String(idx));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-4 pt-4 pb-2.5 border-b border-black/[.07] flex-shrink-0">
        <p className="text-[11px] font-semibold tracking-[.04em] text-[#737373]">Squad</p>
      </div>
      <div
        className="flex-1 overflow-y-auto p-2"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {squad.map((p, i) => (
          <div
            key={i}
            draggable={!used.has(i)}
            onDragStart={!used.has(i) ? e => onDragStart(e, i) : undefined}
            className={cn(
              'flex items-center gap-2 px-2 py-2 rounded-lg cursor-grab transition-colors duration-[120ms] select-none',
              used.has(i)
                ? 'opacity-25 pointer-events-none'
                : 'hover:bg-[#f5f5f5]'
            )}
          >
            <span className="w-[22px] text-[11px] font-medium text-[#737373] text-right flex-shrink-0">{p.n}</span>
            <span className="text-[14px] text-[#262626] flex-1 whitespace-nowrap overflow-hidden text-ellipsis">{p.name}</span>
            <span className="text-[12px] font-medium text-[#737373] flex-shrink-0">{p.pos}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
