import type { MyStanding } from '@/features/season/tournaments';
import { StandingSummary } from '../../common/standing-summary';

type FinalLeagueStandingProps = {
  standing: Extract<MyStanding, { type: 'GROUP' }>;
};

export const FinalLeagueStanding = ({ standing }: FinalLeagueStandingProps) => {
  const isChampion = standing.position === 1;

  return (
    <StandingSummary
      standing={{ ...standing, phaseName: 'Classificação final' }}
      format={'LEAGUE'}
      label={isChampion ? 'Campeão' : 'Classificação final'}
      tone={isChampion ? 'gold' : 'neutral'}
    />
  );
};
