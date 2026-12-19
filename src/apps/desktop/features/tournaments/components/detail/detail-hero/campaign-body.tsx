import type { ComponentProps } from 'react';
import type {
  MyStandingStatus,
  TournamentDetail,
} from '@/features/season/tournaments';
import { StandingSummary } from '../../common/standing-summary';
import { BigLine } from './big-line';
import { FinalLeagueStanding } from './final-league-standing';

type CampaignBodyProps = {
  tournament: TournamentDetail;
};

type BigLineProps = ComponentProps<typeof BigLine>;

const ENDED_CAMPAIGN_LINE: Record<
  Exclude<MyStandingStatus, 'ALIVE'>,
  (phaseName: string) => BigLineProps
> = {
  CHAMPION: (phaseName) => ({
    label: phaseName,
    value: 'Campeão',
    className: 'text-value',
  }),
  ELIMINATED: (phaseName) => ({
    label: 'Caiu em',
    value: phaseName,
    className: 'text-critical',
  }),
  FINISHED: (phaseName) => ({
    label: 'Campanha encerrada',
    value: phaseName,
  }),
};

export const CampaignBody = ({ tournament }: CampaignBodyProps) => {
  const { finishedAt, currentPhase, format } = tournament;
  const standing = tournament.myCampaign.myStanding;

  if (!finishedAt && !currentPhase)
    return (
      <BigLine
        label={'Situação'}
        value={'Aguardando início'}
        className={'text-muted-foreground'}
      />
    );

  if (finishedAt && format === 'LEAGUE' && standing?.type === 'GROUP')
    return <FinalLeagueStanding standing={standing} />;

  if (!standing)
    return (
      <p className={'text-muted-foreground text-sm'}>
        Classificação ainda indisponível.
      </p>
    );

  if (standing.status === 'ALIVE')
    return <StandingSummary standing={standing} format={format} />;

  return (
    <BigLine {...ENDED_CAMPAIGN_LINE[standing.status](standing.phaseName)} />
  );
};
