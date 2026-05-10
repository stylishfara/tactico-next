'use client';

import { useRef, useCallback } from 'react';
import JerseyIcon from './JerseyIcon';
import type { Kit } from '@/lib/data';

interface PlayerCardProps {
  posId: number;
  role: string;
  x: number;
  y: number;
  kit: Kit;
  name: string | null;
  num: number | null;
  onTap: (posId: number) => void;
  onDragEnd: (posId: number, x: number, y: number, outside: boolean) => void;
  pitchRef: React.RefObject<HTMLDivElement | null>;
}

export default function PlayerCard({
  posId,
  role,
  x,
  y,
  kit,
  name,
  num,
  onTap,
  onDragEnd,
  pitchRef,
}: PlayerCardProps) {
  const drag = useRef({ on: false, moved: false, sx: 0, sy: 0 });
  const elRef = useRef<HTMLDivElement>(null);

  const startDrag = useCallback((cx: number, cy: number) => {
    drag.current = { on: true, moved: false, sx: cx, sy: cy };
  }, []);

  const moveDrag = useCallback((cx: number, cy: number) => {
    if (!drag.current.on) return;
    if (!drag.current.moved && (Math.abs(cx - drag.current.sx) > 5 || Math.abs(cy - drag.current.sy) > 5)) {
      drag.current.moved = true;
      elRef.current?.classList.add('opacity-30');
    }
    if (!drag.current.moved) return;
    const r = pitchRef.current?.getBoundingClientRect();
    if (!r) return;
    const nx = Math.max(3, Math.min(97, (cx - r.left) / r.width * 100));
    const ny = Math.max(2, Math.min(98, (cy - r.top) / r.height * 100));
    if (elRef.current) {
      elRef.current.style.left = nx + '%';
      elRef.current.style.top = ny + '%';
    }
  }, [pitchRef]);

  const endDrag = useCallback((cx: number, cy: number) => {
    if (!drag.current.on) return;
    if (drag.current.moved) {
      const r = pitchRef.current?.getBoundingClientRect();
      const outside = !r || cx < r.left || cx > r.right || cy < r.top || cy > r.bottom;
      if (outside) {
        onDragEnd(posId, 0, 0, true);
      } else {
        const nx = Math.max(3, Math.min(97, (cx - r!.left) / r!.width * 100));
        const ny = Math.max(2, Math.min(98, (cy - r!.top) / r!.height * 100));
        onDragEnd(posId, nx, ny, false);
        elRef.current?.classList.remove('opacity-30');
      }
      drag.current = { on: false, moved: false, sx: 0, sy: 0 };
    } else {
      drag.current = { on: false, moved: false, sx: 0, sy: 0 };
      onTap(posId);
    }
  }, [posId, onTap, onDragEnd, pitchRef]);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    startDrag(e.clientX, e.clientY);

    const onMove = (e: MouseEvent) => moveDrag(e.clientX, e.clientY);
    const onUp = (e: MouseEvent) => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      endDrag(e.clientX, e.clientY);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [startDrag, moveDrag, endDrag]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);

    const onMove = (e: TouchEvent) => { e.preventDefault(); const t = e.touches[0]; moveDrag(t.clientX, t.clientY); };
    const onEnd = (e: TouchEvent) => {
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onEnd);
      const t = e.changedTouches[0];
      endDrag(t.clientX, t.clientY);
    };
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', onEnd);
  }, [startDrag, moveDrag, endDrag]);

  return (
    <div
      ref={elRef}
      className="absolute flex flex-col items-center gap-0.5 cursor-pointer z-10 select-none"
      style={{
        left: x + '%',
        top: y + '%',
        transform: 'translate(-50%, -50%)',
        touchAction: 'none',
      }}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      <div className="transition-transform duration-150 hover:scale-[1.08] active:scale-[1.08]"
        style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,.5))' }}>
        <JerseyIcon kit={kit} size={38} num={num} />
      </div>
      <div className="bg-black/70 backdrop-blur-sm rounded-[4px] px-[5px] py-[2px] text-center max-w-[64px]">
        <span className="block text-[9px] font-semibold text-white whitespace-nowrap overflow-hidden text-ellipsis max-w-[62px]">
          {name || role}
        </span>
        <span className="block text-[8px] text-[#34d399] font-medium leading-[1.3]">{role}</span>
      </div>
    </div>
  );
}
