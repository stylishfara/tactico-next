'use client';

import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { useTacticoStore } from '@/lib/store';
import { TEAMS, FORMATIONS } from '@/lib/data';

interface SubSheetProps {
  open: boolean;
  posId: number | null;
  onClose: () => void;
}

export default function SubSheet({ open, posId, onClose }: SubSheetProps) {
  const { team, formation, lineup, bench, doSub } = useTacticoStore();
  const squad = TEAMS[team].players;
  const pos = FORMATIONS[formation];

  if (posId === null) return null;

  const li = lineup.find(l => l.posId === posId);
  const player = li?.playerIdx != null ? squad[li.playerIdx] : null;
  const posData = pos.find(p => p.id === posId);

  function handleSub(benchIdx: number) {
    doSub(posId!, benchIdx);
    onClose();
  }

  return (
    <Drawer open={open} onOpenChange={v => !v && onClose()}>
      <DrawerContent className="max-h-[55vh] flex flex-col">
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-9 h-1 rounded-full bg-[#a3a3a3] opacity-30"/>
        </div>

        <DrawerHeader className="px-4 pb-2.5 border-b border-black/[.07] flex-shrink-0 flex flex-row items-center justify-between">
          <DrawerTitle className="text-[16px] font-semibold text-[#262626]">
            {player ? player.name : (posData?.role || '—')}
          </DrawerTitle>
          <span className="text-[12px] font-medium text-[#10b981] bg-[rgba(16,185,129,.1)] px-2 py-0.5 rounded-full">
            {posData?.role || ''}
          </span>
        </DrawerHeader>

        <p className="text-[11px] font-semibold tracking-[.04em] text-[#737373] px-4 pt-2.5 pb-1 flex-shrink-0">
          Substitute with
        </p>

        <div className="overflow-y-auto flex-1 px-2 pb-4">
          {bench.length === 0 ? (
            <p className="text-[14px] text-[#a3a3a3] text-center py-6">No bench players available</p>
          ) : (
            bench.map(idx => {
              const p = squad[idx];
              return (
                <button
                  key={idx}
                  onClick={() => handleSub(idx)}
                  className="w-full flex items-center gap-2.5 px-2 py-2.5 rounded-lg hover:bg-[#f5f5f5] active:bg-[#f5f5f5] transition-colors text-left"
                >
                  <span className="w-6 text-[12px] font-medium text-[#737373] text-right flex-shrink-0">{p.n}</span>
                  <span className="text-[14px] text-[#262626] flex-1">{p.name}</span>
                  <span className="text-[12px] font-medium text-[#737373]">{p.pos}</span>
                </button>
              );
            })
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
