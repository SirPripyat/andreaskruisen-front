import {
  type Tournament,
  useTournamentTopAssists,
} from '@/features/season/tournaments';
import { LeadersBoard } from './leaders-board';

type AssistsTabProps = {
  tournament: Tournament;
};

export const AssistsTab = ({ tournament }: AssistsTabProps) => {
  const { data, isPending } = useTournamentTopAssists(tournament.id);

  return (
    <LeadersBoard leaders={data ?? []} isPending={isPending} kind={'assists'} />
  );
};
