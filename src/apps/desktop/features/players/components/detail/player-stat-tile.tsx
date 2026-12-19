import type { ReactNode } from 'react';
import { KICKER_CLASS } from '../../utils';

type PlayerStatTileProps = {
  label: string;
  sub: ReactNode;
  children: ReactNode;
};

export const PlayerStatTile = ({
  label,
  sub,
  children,
}: PlayerStatTileProps) => (
  <div
    className={
      'flex min-w-0 flex-col gap-2 border-r px-5 py-4.5 last:border-r-0'
    }
  >
    <span className={KICKER_CLASS}>{label}</span>
    {children}
    <span className={'truncate text-[13px] text-muted-foreground'}>{sub}</span>
  </div>
);
