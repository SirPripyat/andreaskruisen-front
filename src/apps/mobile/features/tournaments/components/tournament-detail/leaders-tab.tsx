import {
  getLeaderRanks,
  LeaderAvatar,
  SectionTitle,
} from '@/apps/mobile/components';
import { Skeleton } from '@/components/ui';
import { useMe } from '@/features/auth';
import {
  type GoalLeader,
  LeadersList,
  type Tournament,
  useGoalLeadersList,
  useTournamentTopAssists,
  useTournamentTopScorers,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

type LeaderKind = 'goals' | 'assists';

const KIND_CONFIG: Record<
  LeaderKind,
  {
    title: string;
    kicker: string;
    unit: string;
    empty: string;
    card: string;
    tone: string;
    ring: string;
    bar: string;
  }
> = {
  goals: {
    title: 'Artilharia',
    kicker: 'Artilheiro',
    unit: 'gols',
    empty: 'Nenhum gol registrado ainda.',
    card: 'border-value/45 bg-warning-surface/60',
    tone: 'text-value',
    ring: 'border-value',
    bar: 'bg-value',
  },
  assists: {
    title: 'Assistências',
    kicker: 'Líder de assistências',
    unit: 'assist.',
    empty: 'Nenhuma assistência registrada ainda.',
    card: 'border-info/45 bg-info-surface',
    tone: 'text-info',
    ring: 'border-info',
    bar: 'bg-info',
  },
};

type LeadersBoardProps = {
  leaders: GoalLeader[];
  isPending: boolean;
  kind: LeaderKind;
};

const LeadersBoard = ({ leaders, isPending, kind }: LeadersBoardProps) => {
  const { data: me } = useMe();
  const config = KIND_CONFIG[kind];
  const {
    search,
    setSearch,
    teamFilter,
    setTeamFilter,
    teams,
    filteredLeaders,
  } = useGoalLeadersList(leaders);

  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-10 w-full rounded-full'} />
        <Skeleton className={'h-24 w-full rounded-2xl'} />
        <Skeleton className={'h-64 w-full rounded-2xl'} />
      </div>
    );

  if (leaders.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {config.empty}
      </p>
    );

  const top = leaders[0];
  const max = top.count;
  const ranks = getLeaderRanks(leaders);
  const total = leaders.reduce((sum, leader) => sum + leader.count, 0);

  return (
    <div className={'flex flex-col gap-6'}>
      <LeadersList
        search={search}
        setSearch={setSearch}
        teamFilter={teamFilter}
        setTeamFilter={setTeamFilter}
        teams={teams}
      />

      <article
        className={cn(
          'flex items-center gap-3.5 rounded-2xl border p-4',
          config.card,
        )}
      >
        <LeaderAvatar
          leader={top}
          className={cn('size-13 border-2 text-base', config.ring)}
        />
        <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span
            className={cn(
              'font-mono font-semibold text-[10px] uppercase tracking-wider',
              config.tone,
            )}
          >
            {config.kicker}
          </span>
          <span
            className={
              'truncate font-display font-extrabold text-2xl uppercase leading-none'
            }
          >
            {top.player.name}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {top.team.name}
          </span>
        </div>
        <div className={'flex shrink-0 flex-col items-end'}>
          <span
            className={cn(
              'font-display font-extrabold text-[44px] leading-[0.9] tabular-nums',
              config.tone,
            )}
          >
            {top.count}
          </span>
          <span
            className={
              'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider'
            }
          >
            {config.unit}
          </span>
        </div>
      </article>

      <section className={'flex flex-col gap-2.5'}>
        <SectionTitle title={config.title} count={`${total} ${config.unit}`} />

        {filteredLeaders.length === 0 ? (
          <p className={'text-center text-muted-foreground text-sm'}>
            {'Nenhum jogador encontrado.'}
          </p>
        ) : (
          <ol className={'overflow-hidden rounded-2xl border bg-card'}>
            {filteredLeaders.map((leader) => {
              const rank = ranks.get(leader.player.id) ?? 0;
              const isMine = leader.team.id === me?.teamId;

              return (
                <li
                  key={leader.player.id}
                  className={cn(
                    'flex items-center gap-2.5 border-b px-3.5 py-2.5 last:border-b-0',
                    isMine && 'bg-accent-surface/60',
                  )}
                >
                  <span
                    className={cn(
                      'w-5.5 shrink-0 text-center font-mono font-semibold text-xs tabular-nums',
                      rank <= 3 ? config.tone : 'text-muted-foreground',
                    )}
                  >
                    {rank}
                  </span>
                  <LeaderAvatar
                    leader={leader}
                    className={'size-8 text-[11px]'}
                  />
                  <div className={'flex min-w-0 flex-1 flex-col'}>
                    <span className={'truncate font-semibold text-sm'}>
                      {leader.player.name}
                    </span>
                    <span
                      className={cn(
                        'truncate font-mono text-[11px] text-muted-foreground',
                        isMine && 'text-accent',
                      )}
                    >
                      {leader.team.name}
                    </span>
                  </div>
                  <div
                    className={'flex w-14 shrink-0 flex-col items-end gap-1'}
                  >
                    <span
                      className={
                        'font-display font-extrabold text-[22px] leading-none tabular-nums'
                      }
                    >
                      {leader.count}
                    </span>
                    <span
                      className={
                        'h-0.75 w-full overflow-hidden rounded-full bg-muted'
                      }
                    >
                      <span
                        className={cn(
                          'block h-full rounded-full',
                          rank === 1 ? config.bar : 'bg-border-strong',
                        )}
                        style={{ width: `${(leader.count / max) * 100}%` }}
                      />
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
};

type LeadersTabProps = {
  tournament: Tournament;
};

export const ScorersTab = ({ tournament }: LeadersTabProps) => {
  const { data, isPending } = useTournamentTopScorers(tournament.id);

  return (
    <LeadersBoard leaders={data ?? []} isPending={isPending} kind={'goals'} />
  );
};

export const AssistsTab = ({ tournament }: LeadersTabProps) => {
  const { data, isPending } = useTournamentTopAssists(tournament.id);

  return (
    <LeadersBoard leaders={data ?? []} isPending={isPending} kind={'assists'} />
  );
};
