import { Link } from 'react-router';
import { SectionTitle, TeamCrest } from '@/apps/mobile/components';
import { Skeleton } from '@/components/ui';
import { useMe } from '@/features/auth';
import {
  type StandingWithOwner,
  type Tournament,
  useQualificationZones,
  useTournamentSituation,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

const GROUP_PHASE_ORDER = 1;

type Zone = 'direct' | 'qualified' | 'champion' | null;

const ZONE_CLASSES: Record<Exclude<Zone, null>, string> = {
  direct: 'bg-info-surface text-info',
  qualified: 'bg-success-surface text-success',
  champion: 'bg-warning-surface text-value',
};

const ZONE_DOT_CLASSES: Record<Exclude<Zone, null>, string> = {
  direct: 'bg-info',
  qualified: 'bg-success',
  champion: 'bg-value',
};

const RESULT_CLASSES: Record<'W' | 'D' | 'L', string> = {
  W: 'bg-success',
  D: 'bg-muted-foreground',
  L: 'bg-destructive',
};

type StandingRowProps = {
  standing: StandingWithOwner;
  zone: Zone;
  isMine: boolean;
  divider?: { label: string; className: string };
};

const StandingRow = ({ standing, zone, isMine, divider }: StandingRowProps) => {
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
        to={`/clubs/${standing.teamId}`}
        className={cn(
          'flex items-center gap-2.5 px-3.5 py-2.5 active:bg-muted',
          isMine && 'bg-accent-surface/60',
        )}
      >
        <span
          className={cn(
            'grid size-6 shrink-0 place-items-center rounded-lg font-mono font-semibold text-xs tabular-nums',
            zone ? ZONE_CLASSES[zone] : 'text-muted-foreground',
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
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: last5 é uma lista fixa, sempre substituída por completo
                  key={index}
                  className={cn(
                    'size-1.5 rounded-full',
                    RESULT_CLASSES[result],
                  )}
                />
              ))}
            </span>
          )}
        </div>
      </Link>
    </li>
  );
};

type StandingsTabProps = {
  tournament: Tournament;
};

export const StandingsTab = ({ tournament }: StandingsTabProps) => {
  const { data: me } = useMe();
  const { data: situation, isPending } = useTournamentSituation(tournament.id, {
    round: GROUP_PHASE_ORDER,
  });
  const { qualifyCount, directCount, byeTeamIds } = useQualificationZones(
    tournament.id,
  );

  const isLeague = tournament.format === 'LEAGUE';
  const isChampions = tournament.format === 'CHAMPIONS';
  const isSingleTable = isLeague || isChampions;
  const championId = tournament.finishedAt ? tournament.champion?.id : null;

  const entries = Object.entries(situation?.groups ?? {}).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  const getZone = (standing: StandingWithOwner, index: number): Zone => {
    if (standing.teamId === championId) return 'champion';
    if (qualifyCount === null || index >= qualifyCount) return null;
    if (
      byeTeamIds.has(standing.teamId) ||
      (directCount !== null && index < directCount)
    )
      return 'direct';
    return 'qualified';
  };

  // CHAMPIONS: a tabela única é cortada em três faixas.
  const getDivider = (index: number) => {
    if (!isChampions || qualifyCount === null) return undefined;
    if (directCount !== null && index === 0)
      return {
        label: `Direto às quartas · 1º–${directCount}º`,
        className: 'text-info',
      };
    if (directCount !== null && index === directCount)
      return {
        label: `Playoff · ${directCount + 1}º–${qualifyCount}º`,
        className: 'text-success',
      };
    if (index === qualifyCount)
      return { label: 'Eliminados', className: 'text-muted-foreground' };
    return undefined;
  };

  const hasByes = byeTeamIds.size > 0;
  const legend = [
    ...(isChampions && qualifyCount !== null
      ? [
          { zone: 'direct' as const, label: 'Direto às quartas' },
          { zone: 'qualified' as const, label: 'Playoff' },
        ]
      : []),
    ...(!isSingleTable && qualifyCount !== null
      ? [
          ...(hasByes
            ? [{ zone: 'direct' as const, label: 'Bye — avança direto' }]
            : []),
          { zone: 'qualified' as const, label: 'Classificado' },
        ]
      : []),
    ...(championId ? [{ zone: 'champion' as const, label: 'Campeão' }] : []),
  ];

  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-7 w-40'} />
        <Skeleton className={'h-80 w-full rounded-2xl'} />
      </div>
    );

  if (entries.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {isSingleTable
          ? 'Nenhum jogo gerado ainda.'
          : 'Nenhuma fase de grupos ativa neste torneio.'}
      </p>
    );

  return (
    <div className={'flex flex-col gap-6'}>
      {legend.length > 0 && (
        <div className={'-mb-2 flex flex-wrap gap-x-3.5 gap-y-1.5'}>
          {legend.map((item) => (
            <span
              key={item.label}
              className={
                'inline-flex items-center gap-1.5 text-muted-foreground text-xs'
              }
            >
              <span
                className={cn(
                  'size-1.75 rounded-full',
                  ZONE_DOT_CLASSES[item.zone],
                )}
              />
              {item.label}
            </span>
          ))}
        </div>
      )}

      {entries.map(([groupLabel, standings]) => (
        <section key={groupLabel} className={'flex flex-col gap-2.5'}>
          <SectionTitle
            title={
              isLeague
                ? 'Classificação'
                : isChampions
                  ? 'Fase de liga'
                  : `Grupo ${groupLabel}`
            }
            count={`${standings.length} times`}
          />

          <ol className={'overflow-hidden rounded-2xl border bg-card'}>
            {standings.map((standing, index) => (
              <StandingRow
                key={standing.teamId}
                standing={standing}
                zone={getZone(standing, index)}
                isMine={standing.teamId === me?.teamId}
                divider={getDivider(index)}
              />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
};
