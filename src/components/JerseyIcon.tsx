'use client';

import { useMemo } from 'react';
import type { Kit } from '@/lib/data';
import { jerseyIcon } from '@/lib/jersey';

interface JerseyIconProps {
  kit: Kit;
  size?: number;
  num?: number | null;
}

export default function JerseyIcon({ kit, size = 44, num = null }: JerseyIconProps) {
  const svg = useMemo(() => jerseyIcon(kit, size, num), [kit, size, num]);
  return (
    <span
      dangerouslySetInnerHTML={{ __html: svg }}
      style={{ display: 'block', width: size, height: size }}
    />
  );
}
