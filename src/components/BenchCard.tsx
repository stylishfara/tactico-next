'use client';

import JerseyIcon from './JerseyIcon';
import type { Kit } from '@/lib/data';
import { cn } from '@/lib/utils';

interface BenchCardProps {
  pos: string;
  name: string;
  num: number;
  kit: Kit;
  benchIdx: number;
}

function posBadgeClass(pos: string): string {
  if (pos === 'GK') return 'bg-[#fef3c7] text-[#d97706]';
  if (['CB', 'LB', 'RB', 'DEF'].includes(pos)) return 'bg-[#dbeafe] text-[#2563eb]';
  if (['CM', 'DM', 'AM', 'MID'].includes(pos)) return 'bg-[#dcfce7] text-[#16a34a]';
  return 'bg-[#fee2e2] text-[#dc2626]';
}

export default function BenchCard({ pos, name, num, kit, benchIdx }: BenchCardProps) {
  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('benchIdx', String(benchIdx));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="flex flex-col items-center gap-[3px] cursor-grab flex-shrink-0 bg-white border border-black/[.07] rounded-xl px-2 pt-1.5 pb-2 min-w-[72px] max-w-[72px] active:opacity-70"
      style={{ touchAction: 'pan-x' }}
    >
      <span className={cn(
        'text-[10px] font-bold tracking-[.04em] px-[7px] py-[2px] rounded-full text-center self-center leading-[1.4]',
        posBadgeClass(pos)
      )}>
        {pos}
      </span>
      <div style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.25))' }}>
        <JerseyIcon kit={kit} size={36} num={num} />
      </div>
      <span className="block text-[10px] font-semibold text-[#262626] whitespace-nowrap overflow-hidden text-ellipsis max-w-[60px] text-center">
        {name}
      </span>
      <span className="block text-[10px] font-normal text-[#737373] text-center">{num}</span>
    </div>
  );
}
