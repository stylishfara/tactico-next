'use client';

import { RotateCcw, Download } from 'lucide-react';
import { TEAMS } from '@/lib/data';
import { useTacticoStore } from '@/lib/store';
import { jerseyIcon, gkKit } from '@/lib/jersey';

function svgToImage(svg: string): Promise<HTMLImageElement> {
  return new Promise(resolve => {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.src = url;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

export default function Header() {
  const { team, setTeam, resetAll, lineup, bench, overrides, formation } = useTacticoStore();
  const teamNames = Object.keys(TEAMS).sort();

  async function exportSnapshot() {
    const CW = 840, CH = 1260;
    const cv = document.createElement('canvas');
    cv.width = CW; cv.height = CH;
    const ctx = cv.getContext('2d')!;

    // Pitch stripes
    ctx.save();
    roundRect(ctx, 0, 0, CW, CH, 18);
    ctx.clip();
    for (let i = 0, e = true; i < CH; i += 54, e = !e) {
      ctx.fillStyle = e ? '#285922' : '#2b5f25';
      ctx.fillRect(0, i, CW, 54);
    }

    // Pitch lines
    const SC = CW / 420;
    ctx.strokeStyle = 'rgba(255,255,255,.5)';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.strokeRect(18 * SC, 18 * SC, 384 * SC, 609 * SC);
    ctx.beginPath(); ctx.moveTo(18 * SC, 322.5 * SC); ctx.lineTo(402 * SC, 322.5 * SC); ctx.stroke();
    ctx.beginPath(); ctx.arc(210 * SC, 322.5 * SC, 54 * SC, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(210 * SC, 322.5 * SC, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeRect(88 * SC, 18 * SC, 244 * SC, 87 * SC);
    ctx.strokeRect(143 * SC, 18 * SC, 134 * SC, 28 * SC);
    ctx.beginPath(); ctx.arc(210 * SC, 82 * SC, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeRect(88 * SC, 540 * SC, 244 * SC, 87 * SC);
    ctx.strokeRect(143 * SC, 599 * SC, 134 * SC, 28 * SC);
    ctx.beginPath(); ctx.arc(210 * SC, 563 * SC, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Players
    const squad = TEAMS[team].players;
    const kit = TEAMS[team].kit;
    const fpos = (await import('@/lib/data')).FORMATIONS[formation];
    const JSZ = 88;

    for (const li of lineup) {
      const pd = fpos.find(p => p.id === li.posId)!;
      const ov = overrides[li.posId];
      const cx2 = ((ov ? ov.x : pd.x) / 100) * CW;
      const cy2 = ((ov ? ov.y : pd.y) / 100) * CH;
      const player = li.playerIdx !== null ? squad[li.playerIdx] : null;
      const uk = pd.role === 'GK' ? gkKit(kit) : kit;
      const img = await svgToImage(jerseyIcon(uk, JSZ, player ? player.n : null));
      ctx.drawImage(img, cx2 - JSZ / 2, cy2 - JSZ / 2 - 6, JSZ, JSZ);
      const name = player ? player.name : pd.role;
      ctx.font = 'bold 17px Inter,system-ui,sans-serif';
      ctx.textAlign = 'center';
      const tw2 = ctx.measureText(name).width;
      ctx.fillStyle = 'rgba(0,0,0,.78)';
      roundRect(ctx, cx2 - tw2 / 2 - 7, cy2 + JSZ / 2 - 10, tw2 + 14, 22, 5);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillText(name, cx2, cy2 + JSZ / 2 + 6);
      ctx.fillStyle = 'rgba(255,255,255,.6)';
      ctx.font = '600 13px Inter,system-ui,sans-serif';
      ctx.fillText(pd.role, cx2, cy2 + JSZ / 2 + 22);
    }

    // Header bar
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fillRect(0, 0, CW, 52);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px Inter,system-ui,sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(team, 24, 34);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.font = '600 17px Inter,system-ui,sans-serif';
    ctx.fillText(formation, CW - 80, 34);

    // Logo bar
    const BH = 68;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, CH - BH, CW, BH);
    ctx.font = '800 28px Inter,system-ui,sans-serif';
    ctx.textAlign = 'left';
    const tacW = ctx.measureText('Tac').width;
    const startX = CW / 2 - ctx.measureText('Tactico').width / 2;
    ctx.fillStyle = '#fff';
    ctx.fillText('Tac', startX, CH - BH / 2 + 10);
    ctx.fillStyle = '#10b981';
    ctx.fillText('tico', startX + tacW, CH - BH / 2 + 10);
    ctx.fillStyle = 'rgba(255,255,255,.3)';
    ctx.font = '500 13px Inter,system-ui,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Football Tactics Builder', CW / 2, CH - BH / 2 + 28);

    const a = document.createElement('a');
    a.download = `${team.replace(/\s+/g, '_')}_${formation}.png`;
    a.href = cv.toDataURL('image/png');
    a.click();
  }

  return (
    <header className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between px-3 h-11 bg-black/50 backdrop-blur-md rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.35)] border border-white/[.08]">
      <div className="text-[15px] font-[800] tracking-tight whitespace-nowrap text-white">
        Tac<em className="not-italic text-[#10b981]">tico</em>
      </div>
      <div className="flex items-center gap-1.5">
        <select
          value={team}
          onChange={e => setTeam(e.target.value)}
          className="bg-white/10 text-white border border-white/20 rounded-lg px-2.5 pr-6 h-8 text-[11px] font-medium cursor-pointer appearance-none min-w-0 focus:outline-none focus:border-[#10b981]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.6)' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 7px center',
          }}
        >
          {teamNames.map(name => (
            <option key={name} value={name} className="bg-[#1a1a1a] text-white">{name}</option>
          ))}
        </select>

        <button
          onClick={resetAll}
          title="Reset"
          className="flex items-center justify-center w-8 h-8 bg-white/10 text-white/60 border border-white/15 rounded-lg hover:bg-white/20 hover:text-white transition-colors"
        >
          <RotateCcw size={13} />
        </button>

        <button
          onClick={exportSnapshot}
          title="Export"
          className="flex items-center justify-center w-8 h-8 bg-[#10b981] text-white rounded-lg hover:bg-[#059669] transition-colors shadow-[0_2px_8px_rgba(16,185,129,.4)]"
        >
          <Download size={13} />
        </button>
      </div>
    </header>
  );
}
