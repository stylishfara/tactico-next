'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Pitch from '@/components/Pitch';
import Bench from '@/components/Bench';
import FormationPanel from '@/components/FormationPanel';
import SquadPanel from '@/components/SquadPanel';
import TabBar from '@/components/TabBar';

export type ActiveTab = 'pitch' | 'formation' | 'squad';

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('pitch');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 relative overflow-hidden">
        {/* Pitch always rendered underneath */}
        <div className="absolute inset-0 flex flex-col">
          <Pitch />
          <Bench />
        </div>

        {/* Floating header pill */}
        <Header />

        {/* Formation overlay */}
        {activeTab === 'formation' && (
          <div className="absolute inset-0 z-20 bg-white">
            <FormationPanel onSelect={() => setActiveTab('pitch')} />
          </div>
        )}

        {/* Squad overlay */}
        {activeTab === 'squad' && (
          <div className="absolute inset-0 z-20 bg-white">
            <SquadPanel />
          </div>
        )}
      </div>

      <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
