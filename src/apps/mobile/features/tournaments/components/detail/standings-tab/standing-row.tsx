import { Link } from 'react-router';
import {
  RecentFormChip,
  STANDING_RESULT_TO_FORM,
  TeamCrest,
} from '@/components';
import type { StandingWithOwner } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { STANDING_ZONE_CLASSES, type StandingZone } from '../../../constants';

type StandingRowProps = {
  standing: StandingWithOwner;
  zone: StandingZone;
  isMine: boolean;
  divider?: { label: string; className: string };
};

export const StandingRow = ({
  standing,
  zone,
  isMine,
  divider,
}: StandingRowProps) => {
  const goalDifference = standing.goalDifference;

  return (
    <li className={'border-b last:border-b-0'}>
      {divider && (
        <div
          className={cn(
            'border-b bg-background/60 px-3.5 py-1.5 font-mono font-semibold text-[10px] uppercase tracking-wider',
            divider.className,
          )}
        >
          {divider.label}
        </div>
      )}

      <Link
        to={`/teams/${standing.teamId}`}
        className={cn(
          'flex items-center gap-2.5 px-3.5 py-2.5 active:bg-muted',
          isMine && 'bg-accent-surface/60',
        )}
      >
        <span
          className={cn(
            'grid size-6 shrink-0 place-items-center rounded-lg font-mono font-semibold text-xs tabular-nums',
            zone ? STANDING_ZONE_CLASSES[zone] : 'text-muted-foreground',
          )}
        >
          {standing.position}
        </span>

        <TeamCrest crestUrl={standing.teamCrestUrl} />

        <div className={'flex min-w-0 flex-1 flex-col'}>
          <span className={'truncate font-semibold text-sm leading-tight'}>
            <span className={cn(isMine && 'text-accent')}>
              {standing.teamName}
            </span>
            {standing.owner && (
              <span className={'font-normal text-muted-foreground'}>
                {' '}
                · {standing.owner.name}
              </span>
            )}
          </span>
          <span
            className={
              'truncate font-mono text-[11px] text-muted-foreground tabular-nums'
            }
          >
            J {standing.played} · {standing.wins}V {standing.draws}E{' '}
            {standing.losses}D ·{' '}
            <span
              className={cn(
                goalDifference > 0 && 'text-success',
                goalDifference < 0 && 'text-destructive',
              )}
            >
              SG {goalDifference > 0 ? '+' : ''}
              {goalDifference}
            </span>
          </span>
        </div>

        <div className={'flex shrink-0 flex-col items-end gap-1'}>
          <span
            className={
              'font-display font-extrabold text-[22px] leading-none tabular-nums'
            }
          >
            {standing.points}
          </span>
          {standing.last5.length > 0 && (
            <span className={'flex gap-0.75'}>
              {standing.last5.map((result, index) => (
                <RecentFormChip
                  // biome-ignore lint/suspicious/noArrayIndexKey: last5 é uma lista fixa, sempre substituída por completo
                  key={index}
                  result={STANDING_RESULT_TO_FORM[result]}
                  variant={'dot'}
                />
              ))}
            </span>
          )}
        </div>
      </Link>
    </li>
  );
};
