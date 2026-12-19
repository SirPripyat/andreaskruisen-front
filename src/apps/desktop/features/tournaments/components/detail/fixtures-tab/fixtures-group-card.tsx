import type { ReactNode } from 'react';
import {
  getPlayedCountLabel,
  type MatchListItem,
} from '@/features/season/tournaments';

type FixturesGroupCardProps = {
  label: string;
  matches: MatchListItem[];
  children: ReactNode;
};

export const FixturesGroupCard = ({
  label,
  matches,
  children,
}: FixturesGroupCardProps) => (
  <article className={'overflow-hidden rounded-2xl border'}>
    <header
      className={
        'flex items-center justify-between border-b bg-muted/40 px-4 py-3'
      }
    >
      <span className={'font-display font-extrabold text-lg uppercase'}>
        {`Grupo ${label}`}
      </span>
      <span className={'font-mono text-[11px] text-muted-foreground'}>
        {`${getPlayedCountLabel(matches)} disputados`}
      </span>
    </header>
    <div className={'flex flex-col'}>{children}</div>
  </article>
);
