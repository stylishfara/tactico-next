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
    <nav className="flex items-center justify-center h-[68px] relative z-30 flex-shrink-0 pb-2"
      style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.92) 60%, transparent)' }}
    >
      <div
        className="flex items-center gap-1 p-1.5 rounded-full"
        style={{
          background: 'rgba(255,255,255,0.28)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.55)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 1.5px 0 rgba(255,255,255,0.6) inset',
        }}
      >
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            title={label}
            className={cn(
              'w-11 h-11 flex flex-col items-center justify-center gap-0.5 rounded-full flex-shrink-0 transition-all duration-200',
              activeTab === id
                ? 'text-white shadow-[0_2px_10px_rgba(16,185,129,.45)]'
                : 'text-[#737373] hover:text-[#262626]'
            )}
            style={activeTab === id ? {
              background: 'linear-gradient(135deg, #10b981, #059669)',
            } : {
              background: 'transparent',
            }}
          >
            <Icon />
          </button>
        ))}
      </div>
    </nav>
  );
}
