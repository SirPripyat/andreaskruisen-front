import { TrophyIcon } from 'lucide-react';
import { SectionTitle } from '@/apps/mobile/components';
import { useHallOfFamePlayers } from '@/features/season/hall-of-fame';
import type { TournamentFormat } from '@/features/season/tournaments';
import { cn, getInitials } from '@/lib';

type MvpWinnersListProps = {
  format: TournamentFormat;
  myTeamId?: string | null;
};

// Craque do Campeonato de cada edição, da mais recente pra mais antiga.
// Some enquanto carrega e quando ainda não há eleição encerrada.
export const MvpWinnersList = ({ format, myTeamId }: MvpWinnersListProps) => {
  const { data } = useHallOfFamePlayers(format);
  const mvps = [...(data?.mvps ?? [])].reverse();

  if (mvps.length === 0) return null;

  return (
    <section className={'mt-2 flex flex-col gap-2.5'}>
      <SectionTitle title={'Craque do Campeonato'} count={mvps.length} />
      <ul className={'flex flex-col'}>
        {mvps.map((mvp) => (
          <li
            key={mvp.tournament.id}
            className={cn(
              'flex items-center gap-3 border-t px-1 py-2.5',
              mvp.team.id === myTeamId && 'bg-accent-surface/60',
            )}
          >
            <span
              className={
                'relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-value bg-muted font-semibold text-muted-foreground text-xs'
              }
            >
              {getInitials(mvp.player.name)}
              {mvp.player.photoUrl && (
                <img
                  src={mvp.player.photoUrl}
                  alt={''}
                  loading={'lazy'}
                  className={
                    'absolute inset-0 size-full object-cover object-top'
                  }
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
              )}
            </span>
            <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
              <span className={'truncate font-semibold'}>
                {mvp.player.name}
              </span>
              <span
                className={
                  'truncate font-mono text-[11px] text-muted-foreground'
                }
              >
                {`${mvp.tournament.name} · ${mvp.team.name}`}
              </span>
            </span>
            <span className={'flex items-center gap-1 text-value'}>
              <TrophyIcon aria-hidden={true} className={'size-3.5'} />
              <span
                className={'font-display font-extrabold text-xl leading-none'}
              >
                {mvp.points}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
