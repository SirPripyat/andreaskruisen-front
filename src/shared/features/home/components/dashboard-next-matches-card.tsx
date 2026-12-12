import { Card, Skeleton } from '@/components/ui';
import { cn } from '@/lib';
import type { DashboardUpcomingMatch } from '../types';

type DashboardNextMatchesCardProps = {
  matches?: DashboardUpcomingMatch[];
  isPending: boolean;
};

const CARD_CLASS = 'gap-2 rounded-2xl p-5 md:gap-3 md:p-6';

const describeStage = (match: DashboardUpcomingMatch) =>
  [match.tournamentName, match.phaseName].filter(Boolean).join(' · ');

const describeShortStage = (match: DashboardUpcomingMatch) =>
  match.round === null
    ? match.phaseName.slice(0, 3).toUpperCase()
    : `R${match.round}`;

export const DashboardNextMatchesCard = ({
  matches,
  isPending,
}: DashboardNextMatchesCardProps) => {
  if (isPending || !matches) {
    return (
      <Card className={CARD_CLASS}>
        <Skeleton className={'h-5 w-24'} />
        <Skeleton className={'h-12 w-full'} />
        <Skeleton className={'h-12 w-full'} />
      </Card>
    );
  }

  return (
    <Card className={CARD_CLASS}>
      <h2 className={'font-semibold text-sm'}>{'Agenda'}</h2>

      {matches.length === 0 ? (
        <p className={'text-muted-foreground text-sm'}>
          {'Nenhuma partida agendada.'}
        </p>
      ) : (
        <ul className={'flex flex-col'}>
          {matches.map((match, index) => (
            <li
              key={match.id}
              className={cn(
                'flex items-center gap-3 py-2.5 md:gap-3.5 md:py-3',
                index > 0 && 'border-t',
              )}
            >
              <span
                className={cn(
                  'w-9 shrink-0 font-mono font-semibold text-[11px] md:w-11',
                  index === 0 ? 'text-accent' : 'text-muted-foreground',
                )}
              >
                {describeShortStage(match)}
              </span>
              <img
                src={match.opponent.crestUrl}
                alt={''}
                className={'size-7 shrink-0 object-contain'}
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
              <div className={'flex min-w-0 flex-1 flex-col'}>
                <span className={'truncate font-semibold text-sm'}>
                  {`vs ${match.opponent.name}`}
                </span>
                <span className={'truncate text-muted-foreground text-xs'}>
                  {describeStage(match)}
                </span>
              </div>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2.5 py-0.5 font-semibold text-[11px]',
                  match.isHome
                    ? 'bg-foreground text-background'
                    : 'border border-border-strong',
                )}
              >
                {match.isHome ? 'Casa' : 'Fora'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};
