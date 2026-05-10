'use client';

import type { ActiveTab } from '@/app/page';
import { cn } from '@/lib/utils';

interface TabBarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

function FormationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  );
}

function PitchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
    </svg>
  );
}

function SquadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="8" y1="6" x2="21" y2="6"/>
      <line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/>
      <circle cx="3" cy="6" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="3" cy="12" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="3" cy="18" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}

const tabs: { id: ActiveTab; icon: React.FC; label: string }[] = [
  { id: 'formation', icon: FormationIcon, label: 'Formation' },
  { id: 'pitch', icon: PitchIcon, label: 'Pitch' },
  { id: 'squad', icon: SquadIcon, label: 'Squad' },
];

export default function TabBar({ activeTab, setActiveTab }: TabBarProps) {
  return (
    <nav className="flex items-center justify-center h-[68px] bg-white relative z-30 flex-shrink-0 pb-2 border-t border-black/[.07]">
      <div className="flex items-center gap-2 bg-white border border-black/[.11] rounded-full p-1.5 shadow-[0_4px_24px_rgba(0,0,0,.12)]">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            title={label}
            className={cn(
              'w-11 h-11 flex items-center justify-center border-none rounded-full flex-shrink-0 p-2.5 transition-colors duration-150',
              activeTab === id
                ? 'bg-[#10b981] text-white'
                : 'bg-transparent text-[#a3a3a3] hover:bg-[#f5f5f5] hover:text-[#737373]'
            )}
          >
            <Icon />
          </button>
        ))}
      </div>
    </nav>
  );
}
