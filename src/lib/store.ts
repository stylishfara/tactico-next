'use client';

import { create } from 'zustand';
import { TEAMS, FORMATIONS } from './data';

export interface LineupSlot {
  posId: number;
  playerIdx: number | null;
}

interface TacticoState {
  team: string;
  formation: string;
  lineup: LineupSlot[];
  bench: number[];
  overrides: Record<number, { x: number; y: number }>;

  // actions
  setTeam: (team: string) => void;
  setFormation: (formation: string) => void;
  doSub: (posId: number, benchIdx: number) => void;
  resetAll: () => void;
  updateOverride: (posId: number, x: number, y: number) => void;
  sendToBench: (posId: number) => void;
  dropFromBench: (benchIdx: number, x: number, y: number) => void;
}

function buildLineup(team: string, formation: string): { lineup: LineupSlot[]; bench: number[] } {
  const squad = TEAMS[team].players;
  const pos = FORMATIONS[formation];
  const lineup: LineupSlot[] = pos.map((p, i) => ({
    posId: p.id,
    playerIdx: i < squad.length ? i : null,
  }));
  const used = new Set(lineup.map(l => l.playerIdx).filter((x): x is number => x !== null));
  const bench = squad.map((_, i) => i).filter(i => !used.has(i));
  return { lineup, bench };
}

export const useTacticoStore = create<TacticoState>((set, get) => {
  const initialTeam = 'Arsenal';
  const initialFormation = '4-3-3';
  const { lineup, bench } = buildLineup(initialTeam, initialFormation);

  return {
    team: initialTeam,
    formation: initialFormation,
    lineup,
    bench,
    overrides: {},

    setTeam: (team) => {
      const { formation } = get();
      const { lineup, bench } = buildLineup(team, formation);
      set({ team, lineup, bench, overrides: {} });
    },

    setFormation: (formation) => {
      const { lineup: oldLineup } = get();
      const newPos = FORMATIONS[formation];
      const newLineup: LineupSlot[] = newPos.map((p, i) => ({
        posId: p.id,
        playerIdx: oldLineup[i]?.playerIdx ?? null,
      }));
      set({ formation, lineup: newLineup, overrides: {} });
    },

    doSub: (posId, benchIdx) => {
      const { lineup, bench } = get();
      const li = lineup.find(l => l.posId === posId);
      if (!li) return;
      const out = li.playerIdx;
      const newLineup = lineup.map(l =>
        l.posId === posId ? { ...l, playerIdx: benchIdx } : l
      );
      const newBench = bench.filter(i => i !== benchIdx);
      if (out !== null && !newBench.includes(out)) newBench.push(out);
      set({ lineup: newLineup, bench: newBench });
    },

    resetAll: () => {
      const { team, formation } = get();
      const { lineup, bench } = buildLineup(team, formation);
      set({ lineup, bench, overrides: {} });
    },

    updateOverride: (posId, x, y) => {
      const { overrides } = get();
      set({ overrides: { ...overrides, [posId]: { x, y } } });
    },

    sendToBench: (posId) => {
      const { lineup, bench, overrides } = get();
      const li = lineup.find(l => l.posId === posId);
      if (!li || li.playerIdx === null) return;
      const newLineup = lineup.map(l =>
        l.posId === posId ? { ...l, playerIdx: null } : l
      );
      const newBench = bench.includes(li.playerIdx) ? bench : [...bench, li.playerIdx];
      const newOverrides = { ...overrides };
      delete newOverrides[posId];
      set({ lineup: newLineup, bench: newBench, overrides: newOverrides });
    },

    dropFromBench: (benchIdx, x, y) => {
      const { lineup, bench, overrides, formation } = get();
      const pos = FORMATIONS[formation];

      // Try to find an empty slot first
      const empty = lineup.find(l => l.playerIdx === null);
      if (empty) {
        const newLineup = lineup.map(l =>
          l.posId === empty.posId ? { ...l, playerIdx: benchIdx } : l
        );
        const newBench = bench.filter(i => i !== benchIdx);
        const newOverrides = { ...overrides, [empty.posId]: { x, y } };
        set({ lineup: newLineup, bench: newBench, overrides: newOverrides });
        return;
      }

      // Find nearest position
      let nearest: LineupSlot | null = null;
      let minD = Infinity;
      lineup.forEach(li => {
        const ov = overrides[li.posId];
        const p = ov || pos.find(p => p.id === li.posId)!;
        const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < minD) { minD = d; nearest = li; }
      });

      if (nearest) {
        const nearestSlot = nearest as LineupSlot;
        const old = nearestSlot.playerIdx;
        const newLineup = lineup.map(l =>
          l.posId === nearestSlot.posId ? { ...l, playerIdx: benchIdx } : l
        );
        const newBench = bench.filter(i => i !== benchIdx);
        if (old !== null && !newBench.includes(old)) newBench.push(old);
        set({ lineup: newLineup, bench: newBench });
      }
    },
  };
});
