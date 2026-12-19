import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Button, HighlightPanel, Skeleton, StatusBadge } from '@/components';
import { useMe } from '@/features/auth';
import {
  getShortPhaseName,
  type MyStanding,
  TOURNAMENT_FORMAT_SHORT_LABELS,
  type TournamentListItem,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import {
  describeNextMatchStage,
  TournamentFormatIcon,
} from '@/shared/features/tournaments';
import { KICKER_CLASS, STANDING_STATUS_META } from '../../../constants';
import { PhaseTrail } from '../../common/phase-trail/phase-trail';
import { StandingSummary } from '../../common/standing-summary';

type FeaturedTournamentProps = {
  tournament?: TournamentListItem;
  otherOngoing: TournamentListItem[];
  isPending: boolean;
};

const getStandingTag = (standing: MyStanding) => {
  if (standing.status === 'ELIMINATED') return 'eliminado';

  if (standing.type === 'GROUP') return `${standing.position}º`;

  return getShortPhaseName(standing.phaseName).toLowerCase();
};

const describeTournament = ({ name, myStanding }: TournamentListItem) =>
  myStanding ? `${name} (${getStandingTag(myStanding)})` : name;

const describeOthers = (others: TournamentListItem[]) =>
  others.map(describeTournament).join(', ');

export const FeaturedTournament = ({
  tournament,
  otherOngoing,
  isPending,
}: FeaturedTournamentProps) => {
  const { data: me } = useMe();

  if (isPending) return <Skeleton className={'h-80 w-full rounded-2xl'} />;
  if (!tournament) return null;

  const { myStanding } = tournament;
  const match = tournament.nextMatch;

  return (
    <section
      aria-label={'Seu torneio em destaque'}
      className={'flex flex-wrap overflow-hidden'}
    >
      <div
        className={
          'flex min-w-0 flex-2/3 flex-col gap-6 rounded-l-2xl border border-foreground/10 p-8'
        }
      >
        <div className={'flex items-center gap-4'}>
          <span
            className={
              'grid size-16 shrink-0 place-items-center rounded-2xl bg-accent-surface text-accent'
            }
          >
            <TournamentFormatIcon
              format={tournament.format}
              className={'size-7.5'}
            />
          </span>

          <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
            <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
              Seu torneio · em andamento
            </span>
            <span
              className={
                'truncate font-display font-extrabold text-[34px] uppercase leading-none'
              }
            >
              {tournament.name}
            </span>
            <span className={'text-[13px] text-muted-foreground'}>
              {TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format]} ·{' '}
              {tournament.maxTeams} times
            </span>
          </div>

          {myStanding && (
            <StatusBadge
              tone={STANDING_STATUS_META[myStanding.status].tone}
              className={'self-start'}
            >
              {STANDING_STATUS_META[myStanding.status].label}
            </StatusBadge>
          )}
        </div>

        {myStanding ? (
          <StandingSummary standing={myStanding} format={tournament.format} />
        ) : (
          <p className={'text-muted-foreground text-sm'}>
            {'Classificação ainda indisponível.'}
          </p>
        )}

        <PhaseTrail tournament={tournament} />

        <div
          className={
            'mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4'
          }
        >
          {otherOngoing.length > 0 ? (
            <span className={'text-[13px] text-muted-foreground'}>
              {'Você também disputa '}
              <span className={'font-semibold text-foreground'}>
                {describeOthers(otherOngoing)}
              </span>
            </span>
          ) : (
            <span />
          )}

          <Button
            variant="link"
            nativeButton={false}
            render={<Link to={`/tournaments/${tournament.id}`} />}
          >
            Ver classificação
            <ChevronRightIcon className={'size-3.5'} />
          </Button>
        </div>
      </div>
      <HighlightPanel.Root className={'min-w-0 flex-1/3 rounded-r-2xl'}>
        {match ? (
          <>
            <div className={'flex flex-col gap-1'}>
              <HighlightPanel.Kicker strong={true}>
                {match.awayTeam
                  ? `Próximo jogo · ${match.homeTeam.id === me?.teamId ? 'Casa' : 'Fora'}`
                  : 'Próximo jogo'}
              </HighlightPanel.Kicker>
              <HighlightPanel.Hint className={'truncate'}>
                {describeNextMatchStage({
                  ...match,
                  tournamentName: tournament.name,
                })}
              </HighlightPanel.Hint>
            </div>
            <HighlightPanel.Matchup
              home={match.homeTeam}
              away={match.awayTeam}
            />
          </>
        ) : (
          <>
            <HighlightPanel.Kicker>{'Próximo jogo'}</HighlightPanel.Kicker>
            <div
              className={'flex flex-1 items-center justify-center text-center'}
            >
              <HighlightPanel.Title>
                {'Nenhuma partida agendada'}
              </HighlightPanel.Title>
            </div>
          </>
        )}
      </HighlightPanel.Root>
    </section>
  );
};
