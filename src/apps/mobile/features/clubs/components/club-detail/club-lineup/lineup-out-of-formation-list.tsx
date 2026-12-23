import type { OutOfFormationPlayer } from '@/features/season/team-detail';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type LineupOutOfFormationListProps = {
  players: OutOfFormationPlayer[];
};

// Reservas sem nenhuma posição cadastrada na formação atual.
export const LineupOutOfFormationList = ({
  players,
}: LineupOutOfFormationListProps) => {
  if (players.length === 0) return null;

  return (
    <section
      aria-labelledby={'lineup-out-title'}
      className={
        'flex flex-col gap-2.5 rounded-2xl border border-border-strong border-dashed p-3.5'
      }
    >
      <h3
        id={'lineup-out-title'}
        className={
          'font-mono font-semibold text-[11px] uppercase tracking-widest'
        }
      >
        {'Sem vaga nesta formação'}
      </h3>
      <ul className={'flex flex-col gap-2'}>
        {players.map((item) => (
          <li key={item.player.id} className={'flex items-center gap-2'}>
            <span
              className={cn(
                'grid h-5.5 min-w-6.5 shrink-0 place-items-center rounded-md px-1 font-display font-extrabold text-accent-foreground text-sm leading-none',
                getOverallRatingIndicatorClassName(item.overall),
              )}
            >
              {item.overall}
            </span>
            <span className={'flex min-w-0 flex-1 flex-col'}>
              <span className={'truncate font-semibold text-sm'}>
                {item.player.name}
              </span>
              {item.coveredPositions.length > 0 && (
                <span className={'text-muted-foreground text-xs'}>
                  {`Entra improvisado na ${item.coveredPositions.join('/')}`}
                </span>
              )}
            </span>
            <span
              className={
                'shrink-0 font-mono font-semibold text-[10px] text-muted-foreground'
              }
            >
              {item.position}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
