'use client';

import { useRef, useState, useCallback } from 'react';
import { useTacticoStore } from '@/lib/store';
import { TEAMS, FORMATIONS } from '@/lib/data';
import { gkKit } from '@/lib/jersey';
import PlayerCard from './PlayerCard';
import SubSheet from './SubSheet';

export default function Pitch() {
  const { team, formation, lineup, overrides, updateOverride, sendToBench, dropFromBench } = useTacticoStore();
  const squad = TEAMS[team].players;
  const kit = TEAMS[team].kit;
  const pos = FORMATIONS[formation];

  const pitchRef = useRef<HTMLDivElement>(null);
  const [subPosId, setSubPosId] = useState<number | null>(null);

  const handleTap = useCallback((posId: number) => {
    setSubPosId(posId);
  }, []);

  const handleDragEnd = useCallback((posId: number, x: number, y: number, outside: boolean) => {
    if (outside) {
      sendToBench(posId);
    } else {
      updateOverride(posId, x, y);
    }
  }, [sendToBench, updateOverride]);

  const handlePitchDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handlePitchDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const idx = e.dataTransfer.getData('benchIdx');
    if (!idx || !pitchRef.current) return;
    const r = pitchRef.current.getBoundingClientRect();
    const x = Math.max(3, Math.min(97, (e.clientX - r.left) / r.width * 100));
    const y = Math.max(2, Math.min(98, (e.clientY - r.top) / r.height * 100));
    dropFromBench(parseInt(idx), x, y);
  };

  return (
    <>
      <div className="flex-1 flex items-center justify-center p-2 overflow-hidden min-h-0">
        <div
          className="relative h-full"
          style={{ aspectRatio: '0.65', maxHeight: 'calc(100dvh - 48px - 130px - 68px)' }}
        >
          {/* Pitch SVG */}
          <svg
            className="absolute inset-0 w-full h-full rounded-xl overflow-hidden"
            viewBox="0 0 420 645"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="ps" x="0" y="0" width="420" height="54" patternUnits="userSpaceOnUse">
                <rect width="420" height="27" fill="#4a5e35"/>
                <rect y="27" width="420" height="27" fill="#526640"/>
              </pattern>
              <filter id="grain">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
                <feColorMatrix type="saturate" values="0"/>
                <feBlend in="SourceGraphic" mode="multiply" result="blend"/>
                <feComposite in="blend" in2="SourceGraphic" operator="in"/>
              </filter>
              <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="transparent"/>
                <stop offset="100%" stopColor="rgba(0,0,0,0.28)"/>
              </radialGradient>
            </defs>
            <rect width="420" height="645" rx="8" fill="url(#ps)"/>
            {/* grain overlay */}
            <rect width="420" height="645" rx="8" fill="rgba(80,60,20,0.07)" filter="url(#grain)"/>
            {/* vignette */}
            <rect width="420" height="645" rx="8" fill="url(#vignette)"/>
            <g stroke="rgba(240,230,200,.32)" strokeWidth="1.5" fill="none">
              <rect x="18" y="18" width="384" height="609" rx="1"/>
              <line x1="18" y1="322.5" x2="402" y2="322.5"/>
              <circle cx="210" cy="322.5" r="54"/>
              <circle cx="210" cy="322.5" r="2.5" fill="rgba(240,230,200,.32)" stroke="none"/>
              <rect x="88" y="18" width="244" height="87"/>
              <rect x="143" y="18" width="134" height="28"/>
              <circle cx="210" cy="82" r="2" fill="rgba(240,230,200,.32)" stroke="none"/>
              <path d="M153 105 A54 54 0 0 0 267 105"/>
              <rect x="88" y="540" width="244" height="87"/>
              <rect x="143" y="599" width="134" height="28"/>
              <circle cx="210" cy="563" r="2" fill="rgba(240,230,200,.32)" stroke="none"/>
              <path d="M153 540 A54 54 0 0 1 267 540"/>
              <rect x="170" y="10" width="80" height="9" strokeOpacity=".22"/>
              <rect x="170" y="626" width="80" height="9" strokeOpacity=".22"/>
              <path d="M18 32 A14 14 0 0 0 32 18" strokeOpacity=".22"/>
              <path d="M388 18 A14 14 0 0 0 402 32" strokeOpacity=".22"/>
              <path d="M18 613 A14 14 0 0 1 32 627" strokeOpacity=".22"/>
              <path d="M402 613 A14 14 0 0 0 388 627" strokeOpacity=".22"/>
            </g>
          </svg>

          {/* Player canvas */}
          <div
            ref={pitchRef}
            className="absolute inset-0 w-full h-full"
            onDragOver={handlePitchDragOver}
            onDrop={handlePitchDrop}
          >
            {lineup.map(li => {
              const pd = pos.find(p => p.id === li.posId)!;
              const ov = overrides[li.posId];
              const px2 = ov ? ov.x : pd.x;
              const py2 = ov ? ov.y : pd.y;
              const player = li.playerIdx !== null ? squad[li.playerIdx] : null;
              const isGK = pd.role === 'GK';
              const uk = isGK ? gkKit(kit) : kit;

              return (
                <PlayerCard
                  key={li.posId}
                  posId={li.posId}
                  role={pd.role}
                  x={px2}
                  y={py2}
                  kit={uk}
                  name={player ? player.name : null}
                  num={player ? player.n : null}
                  onTap={handleTap}
                  onDragEnd={handleDragEnd}
                  pitchRef={pitchRef}
                />
              );
            })}
          </div>
        </div>
      </div>

      <SubSheet
        open={subPosId !== null}
        posId={subPosId}
        onClose={() => setSubPosId(null)}
      />
    </>
  );
}
