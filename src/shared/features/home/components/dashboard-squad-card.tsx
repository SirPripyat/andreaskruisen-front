import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Card,
  Progress,
  Skeleton,
} from '@/components/ui';
import { cn, getInitials, getOverallRatingIndicatorClassName } from '@/lib';
import type { DashboardSquad } from '../types';

type DashboardSquadCardProps = {
  teamId?: string;
  squad?: DashboardSquad;
  isPending: boolean;
  // `bars` (desktop): barras de média por setor; `tiles` (mobile): 4 blocos.
  variant?: 'bars' | 'tiles';
};

type SectorAverage = {
  sector: string;
  average: number | null;
};

const CARD_CLASS = 'gap-4 rounded-2xl p-5 md:gap-5 md:p-6';

const formatAverage = (average: number | null) =>
  average === null ? '—' : Math.round(average);

const getStrongestSector = (sectors: SectorAverage[]) =>
  sectors.reduce<SectorAverage | null>(
    (best, current) =>
      (current.average ?? -1) > (best?.average ?? -1) ? current : best,
    null,
  )?.sector;

const SectorBars = ({ sectors }: { sectors: SectorAverage[] }) => (
  <div className={'flex flex-col gap-2.5'}>
    {sectors.map(({ sector, average }) => (
      <div key={sector} className={'flex items-center gap-2.5 text-xs'}>
        <span className={'w-8 font-mono text-muted-foreground'}>{sector}</span>
        {/* O className do Progress vai pro track, não pro root: sem esse
            wrapper o root fica com largura 0 dentro da linha flex. */}
        <div className={'min-w-0 flex-1'}>
          <Progress
            value={average ?? 0}
            max={99}
            indicatorClassName={getOverallRatingIndicatorClassName(
              average ?? 0,
            )}
          />
        </div>
        <b className={'w-6 text-right tabular-nums'}>
          {formatAverage(average)}
        </b>
      </div>
    ))}
  </div>
);

const SectorTiles = ({ sectors }: { sectors: SectorAverage[] }) => {
  const strongest = getStrongestSector(sectors);

  return (
    <div className={'grid grid-cols-4 gap-2 text-center'}>
      {sectors.map(({ sector, average }) => (
        <div
          key={sector}
          className={cn(
            'flex flex-col gap-0.5 rounded-lg py-2.5',
            sector === strongest
              ? 'bg-accent-surface text-accent-hover'
              : 'bg-background',
          )}
        >
          <span
            className={cn(
              'font-mono text-[10px]',
              sector !== strongest && 'text-muted-foreground',
            )}
          >
            {sector}
          </span>
          <span
            className={'font-display font-extrabold text-[26px] leading-none'}
          >
            {formatAverage(average)}
          </span>
        </div>
      ))}
    </div>
  );
};

export const DashboardSquadCard = ({
  teamId,
  isPending,
  squad,
  variant = 'bars',
}: DashboardSquadCardProps) => {
  if (isPending) {
    return (
      <Card className={CARD_CLASS}>
        <Skeleton className={'h-5 w-24'} />
        <Skeleton className={'h-16 w-full'} />
        <Skeleton className={'h-20 w-full'} />
      </Card>
    );
  }

  if (!squad) return null;

  const sectors = Object.entries(squad.averages).map(([sector, average]) => ({
    sector,
    average,
  }));

  return (
    <Card className={CARD_CLASS}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'font-semibold text-sm'}>{'Elenco'}</h2>
        <span className={'font-mono text-[11px] text-muted-foreground'}>
          {variant === 'tiles'
            ? `${squad.playerCount} jogadores · média ${squad.startersAverageOverall ?? '—'}`
            : `${squad.playerCount} jogadores`}
        </span>
      </div>

      {variant === 'bars' && (
        <div className={'flex items-end gap-3'}>
          <span
            className={
              'font-black font-display text-[80px] leading-[0.8] tabular-nums'
            }
          >
            {squad.startersAverageOverall ?? '—'}
          </span>
          <span className={'pb-1 text-muted-foreground text-xs leading-snug'}>
            {'média geral'}
            <br />
            {'dos titulares'}
          </span>
        </div>
      )}

      {variant === 'bars' ? (
        <SectorBars sectors={sectors} />
      ) : (
        <SectorTiles sectors={sectors} />
      )}

      {squad.topPlayer && (
        <div
          className={cn(
            'flex items-center gap-3',
            variant === 'bars' && 'rounded-lg bg-background p-3',
          )}
        >
          <Avatar size={'lg'}>
            {squad.topPlayer.photoUrl && (
              <AvatarImage
                src={squad.topPlayer.photoUrl}
                alt={squad.topPlayer.name}
              />
            )}
            <AvatarFallback
              className={'bg-foreground font-bold text-background text-xs'}
            >
              {getInitials(squad.topPlayer.name)}
            </AvatarFallback>
          </Avatar>
          <div className={'flex min-w-0 flex-1 flex-col'}>
            <span className={'truncate font-semibold text-[13px]'}>
              {squad.topPlayer.name}
            </span>
            <span className={'text-muted-foreground text-xs'}>
              {`Destaque · ${squad.topPlayer.position}`}
            </span>
          </div>
          <span
            className={'font-display font-extrabold text-[28px] text-value'}
          >
            {Math.round(squad.topPlayer.overallRating)}
          </span>
        </div>
      )}

      <Link
        to={`/clubs/${teamId}?tab=roster`}
        className={
          'mt-auto inline-flex min-h-8 items-center justify-between gap-1.5 font-semibold text-accent text-[13px] hover:underline'
        }
      >
        {'Gerenciar elenco'}
        <ChevronRightIcon className={'size-3.5'} />
      </Link>
    </Card>
  );
};
