'use client';

import { FORMATIONS } from '@/lib/data';
import { useTacticoStore } from '@/lib/store';
import MiniPitch from './MiniPitch';
import { cn } from '@/lib/utils';

interface FormationPanelProps {
  onSelect: () => void;
}

export default function FormationPanel({ onSelect }: FormationPanelProps) {
  const { formation, setFormation } = useTacticoStore();

  function handleFormation(f: string) {
    setFormation(f);
    onSelect();
  }

  return (
    <div className="flex flex-col h-full p-4 gap-3 overflow-hidden">
      <p className="text-[11px] font-semibold tracking-[.04em] text-[#737373] flex-shrink-0">Formation</p>

      <div className="rounded-xl overflow-hidden border border-black/[.11] flex-shrink-0 w-[180px] self-center">
        <MiniPitch formation={formation} />
      </div>

      <div className="flex flex-col gap-1.5 overflow-y-auto flex-1 min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
        {Object.keys(FORMATIONS).map(f => (
          <button
            key={f}
            onClick={() => handleFormation(f)}
            className={cn(
              'text-left flex items-center px-3 h-10 rounded-lg text-[14px] font-medium border transition-all duration-150',
              f === formation
                ? 'bg-[rgba(16,185,129,.1)] text-[#10b981] border-[#10b981]'
                : 'bg-[#f5f5f5] text-[#262626] border-black/[.07] hover:bg-[#e5e5e5] hover:border-black/[.11]'
            )}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
