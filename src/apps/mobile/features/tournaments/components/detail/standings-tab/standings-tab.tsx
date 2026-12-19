import { SectionTitle } from '@/apps/mobile/components';
import { Skeleton } from '@/components/ui';
import { useMe } from '@/features/auth';
import {
  type StandingWithOwner,
  type Tournament,
  useTournamentSituation,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { useQualificationZones } from '@/shared/features/tournaments';
import {
  STANDING_ZONE_DOT_CLASSES,
  type StandingZone,
} from '../../../constants';
import { StandingRow } from './standing-row';

const GROUP_PHASE_ORDER = 1;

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

  const getZone = (
    standing: StandingWithOwner,
    index: number,
  ): StandingZone => {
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
                  STANDING_ZONE_DOT_CLASSES[item.zone],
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
