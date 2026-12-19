import type { DashboardUpcomingMatch } from '../../types';
import { UpcomingMatchRow } from './upcoming-match-row';

type UpcomingMatchesListProps = {
  matches: DashboardUpcomingMatch[];
};

export const UpcomingMatchesList = ({ matches }: UpcomingMatchesListProps) => {
  if (matches.length === 0)
    return (
      <p className={'text-muted-foreground text-sm'}>
        {'Nenhuma partida agendada.'}
      </p>
    );

  return (
    <ul className={'flex flex-col divide-y'}>
      {matches.map((match) => (
        <UpcomingMatchRow key={match.id} match={match} />
      ))}
    </ul>
  );
};
