import {
  type Tournament,
  useTournamentTopScorers,
} from '@/features/season/tournaments';
import { LeadersBoard } from './leaders-board';

type ScorersTabProps = {
  tournament: Tournament;
};

export const ScorersTab = ({ tournament }: ScorersTabProps) => {
  const { data, isPending } = useTournamentTopScorers(tournament.id);

  return (
    <LeadersBoard leaders={data ?? []} isPending={isPending} kind={'goals'} />
  );
};
