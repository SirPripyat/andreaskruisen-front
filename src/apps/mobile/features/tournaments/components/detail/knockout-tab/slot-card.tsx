import {
  type BracketSlot,
  getShortPhaseName,
} from '@/features/season/tournaments';
import { DetailMatchCard } from '../detail-match-card';
import { ProjectedMatchCard } from '../projected-match-card';

type SlotCardProps = {
  slot: BracketSlot;
  roundName: string;
  isFinal: boolean;
  onRegisterGoals: (matchId: string) => void;
};

export const SlotCard = ({
  slot,
  roundName,
  isFinal,
  onRegisterGoals,
}: SlotCardProps) => {
  if (slot.kind === 'bye') return null;

  if (slot.kind === 'projected')
    return <ProjectedMatchCard home={slot.home} away={slot.away} />;

  return (
    <DetailMatchCard
      match={slot.match}
      tag={getShortPhaseName(roundName)}
      isKnockout={true}
      isFinal={isFinal}
      onRegisterGoals={onRegisterGoals}
    />
  );
};
