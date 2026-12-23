import { Link } from 'react-router';
import type { RosterPlayer } from '@/features/season/squads';
import {
  formatDepthDrop,
  formatPlayerPositions,
  getDepthDropTextClassName,
} from '@/features/season/team-detail';
import { cn, getInitials, getOverallRatingIndicatorClassName } from '@/lib';

type LineupDepthRowProps = {
  label: string;
  player: RosterPlayer;
  overall: number;
  isImprovised?: boolean;
  drop?: number | null;
};

// Uma linha da fila da vaga (titular ou reserva) — leva pro perfil dele.
export const LineupDepthRow = ({
  label,
  player,
  overall,
  isImprovised = false,
  drop = null,
}: LineupDepthRowProps) => (
  <li>
    <Link
      to={`/players/${player.id}`}
      className={
        'flex items-center gap-3 rounded-xl border bg-card px-3 py-2.5 transition-colors hover:bg-muted/50'
      }
    >
      <span
        className={
          'w-14 shrink-0 font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.04em]'
        }
      >
        {label}
      </span>
      <span
        className={
          'relative grid size-9.5 shrink-0 place-items-center overflow-hidden rounded-full bg-muted'
        }
      >
        <span aria-hidden={true} className={'font-mono font-semibold text-xs'}>
          {getInitials(player.name)}
        </span>
        {player.photoUrl && (
          <img
            src={player.photoUrl}
            alt={''}
            className={'absolute inset-0 size-full object-cover object-top'}
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
        )}
      </span>
      <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
        <span className={'truncate font-semibold text-sm'}>{player.name}</span>
        <span className={'flex flex-wrap items-center gap-1.5'}>
          <span
            className={
              'font-mono font-semibold text-[11px] text-muted-foreground'
            }
          >
            {formatPlayerPositions(player)}
          </span>
          {isImprovised && (
            <span
              className={
                'inline-flex h-4.5 items-center rounded-full bg-warning-surface px-1.5 font-mono font-semibold text-[10px] text-warning tracking-[0.06em]'
              }
            >
              {'IMPROVISADO'}
            </span>
          )}
        </span>
      </span>
      <span className={'flex shrink-0 flex-col items-end gap-0.5'}>
        <span
          className={cn(
            'grid h-6.5 min-w-8.5 place-items-center rounded-[7px] px-1 font-display font-extrabold text-[17px] text-accent-foreground tabular-nums leading-none',
            getOverallRatingIndicatorClassName(overall),
          )}
        >
          {overall}
        </span>
        {drop !== null && (
          <span
            className={cn(
              'font-mono font-semibold text-[11px]',
              getDepthDropTextClassName(drop),
            )}
          >
            {formatDepthDrop(drop)}
          </span>
        )}
      </span>
    </Link>
  </li>
);
