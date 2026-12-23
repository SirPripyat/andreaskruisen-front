import { Link } from 'react-router';
import { type Formation, getFormationLabel } from '@/features/season/squads';
import type { OutOfFormationPlayer } from '@/features/season/team-detail';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type LineupOutOfFormationCardProps = {
  players: OutOfFormationPlayer[];
  formation: Formation | null;
};

const describe = ({ position, coveredPositions }: OutOfFormationPlayer) =>
  coveredPositions.length > 0
    ? `Melhor como ${position} · hoje só entra improvisado na ${coveredPositions.join('/')}`
    : `Melhor como ${position} · não aparece em nenhuma fila`;

// Reservas sem nenhuma posição cadastrada na formação atual — quem o
// elenco tem "sobrando" e só entra fora de posição.
export const LineupOutOfFormationCard = ({
  players,
  formation,
}: LineupOutOfFormationCardProps) => {
  if (players.length === 0) return null;

  return (
    <section
      aria-labelledby={'lineup-out-title'}
      className={'flex flex-col gap-3 rounded-2xl border p-4.5'}
    >
      <div className={'flex flex-col gap-1'}>
        <h2
          id={'lineup-out-title'}
          className={
            'font-display font-extrabold text-xl uppercase tracking-wide'
          }
        >
          {'Sem vaga nesta formação'}
        </h2>
        <p className={'text-[13px] text-muted-foreground'}>
          {`Reservas cuja posição não existe no ${getFormationLabel(formation)}.`}
        </p>
      </div>

      <ul className={'flex flex-col gap-2'}>
        {players.map((item) => (
          <li key={item.player.id}>
            <Link
              to={`/players/${item.player.id}`}
              className={
                'flex items-center gap-3 rounded-xl bg-card px-3 py-2.5 transition-colors hover:bg-muted/50'
              }
            >
              <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                <span className={'truncate font-semibold text-sm'}>
                  {item.player.name}
                </span>
                <span className={'text-muted-foreground text-xs'}>
                  {describe(item)}
                </span>
              </span>
              <span
                className={
                  'font-mono font-semibold text-muted-foreground text-xs'
                }
              >
                {item.position}
              </span>
              <span
                className={cn(
                  'grid h-5.5 min-w-7.5 place-items-center rounded-md px-1 font-display font-extrabold text-[15px] text-accent-foreground leading-none',
                  getOverallRatingIndicatorClassName(item.overall),
                )}
              >
                {item.overall}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
