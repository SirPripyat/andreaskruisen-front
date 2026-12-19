import type { StandingWithOwner } from '@/features/season/tournaments';
import type { StandingZone } from './standings-columns';
import { StandingsTable } from './standings-table';

type GroupCardProps = {
  label: string;
  standings: StandingWithOwner[];
  myTeamId?: string | null;
  getZone: (standing: StandingWithOwner, index: number) => StandingZone;
};

export const GroupCard = ({
  label,
  standings,
  myTeamId,
  getZone,
}: GroupCardProps) => (
  <article className={'overflow-hidden rounded-2xl border bg-card'}>
    <header className={'flex items-center justify-between px-4 pt-3.5 pb-2.5'}>
      <span className={'font-display font-extrabold text-xl uppercase'}>
        {`Grupo ${label}`}
      </span>
      <span className={'font-mono text-muted-foreground text-xs'}>
        {`${standings.length} times`}
      </span>
    </header>
    <StandingsTable
      standings={standings}
      myTeamId={myTeamId}
      getZone={getZone}
      variant={'compact'}
    />
  </article>
);
