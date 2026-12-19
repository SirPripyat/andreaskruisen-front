import type { GoalLeader } from '@/features/season/tournaments';
import { cn } from '@/lib';
import {
  KICKER_CLASS,
  LEADER_KIND_CONFIG,
  type LeaderKind,
} from '../../../constants';
import { LeaderAvatar } from './leader-avatar';
import { LeaderTeamLabel } from './leader-team-label';

type LeaderBandProps = {
  leaders: GoalLeader[];
  kind: LeaderKind;
  myTeamId?: string | null;
};

// Mesmo desenho do destaque do torneio: o líder com o número grande à
// esquerda, 2º e 3º em lista à direita.
export const LeaderBand = ({ leaders, kind, myTeamId }: LeaderBandProps) => {
  const config = LEADER_KIND_CONFIG[kind];
  const [top, ...chasers] = leaders.slice(0, 3);

  return (
    <section
      aria-label={`Líderes · ${config.title}`}
      className={'flex flex-wrap overflow-hidden rounded-2xl border'}
    >
      <div
        className={
          'flex min-w-0 flex-[2_1_480px] flex-wrap items-end justify-between gap-6 px-8 py-7'
        }
      >
        <div className={'flex min-w-0 flex-col gap-3.5'}>
          <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
            {config.kicker}
          </span>
          <div className={'flex min-w-0 items-center gap-3.5'}>
            <LeaderAvatar leader={top} className={'size-14 text-lg'} />
            <div className={'flex min-w-0 flex-col gap-1'}>
              <span
                className={
                  'truncate font-display font-extrabold text-[34px] uppercase leading-none'
                }
              >
                {top.player.name}
              </span>
              <span className={'text-[13px] text-muted-foreground'}>
                <LeaderTeamLabel
                  leader={top}
                  isMine={top.team.id === myTeamId}
                />
              </span>
            </div>
          </div>
        </div>

        <span className={'flex items-baseline gap-2'}>
          <span
            className={
              'font-black font-display text-[96px] text-accent leading-[0.8]'
            }
          >
            {top.count}
          </span>
          <span className={'text-[13px] text-muted-foreground'}>
            {config.unit}
          </span>
        </span>
      </div>

      {chasers.length > 0 && (
        <ol
          className={
            'flex min-w-0 flex-[1_1_320px] flex-col justify-center border-l'
          }
        >
          {chasers.map((leader, index) => {
            const isMine = leader.team.id === myTeamId;

            return (
              <li
                key={leader.player.id}
                className={cn(
                  'flex items-center gap-3.5 border-b px-6 py-4 last:border-b-0',
                  isMine && 'bg-accent-surface/50',
                )}
              >
                <span
                  className={
                    'w-7 font-black font-display text-[26px] text-muted-foreground'
                  }
                >
                  {`${index + 2}º`}
                </span>
                <LeaderAvatar leader={leader} />
                <span className={'flex min-w-0 flex-1 flex-col'}>
                  <span className={'truncate font-semibold text-sm'}>
                    {leader.player.name}
                  </span>
                  <span className={'text-muted-foreground text-xs'}>
                    <LeaderTeamLabel leader={leader} isMine={isMine} />
                  </span>
                </span>
                <span className={'font-display font-extrabold text-3xl'}>
                  {leader.count}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
};
