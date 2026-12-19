import type { DataTableGroupRow } from '@/components';
import type {
  StandingWithOwner,
  TournamentDetail,
} from '@/features/season/tournaments';
import type { QualificationZones } from '@/shared/features/tournaments';
import type { StandingZone } from '../components/detail/standings-tab/standings-columns';

export type StandingsLegendItem = {
  zone: Exclude<StandingZone, null>;
  label: string;
};

type ZoneParameters = QualificationZones & {
  championId: string | null | undefined;
};

type LegendParameters = QualificationZones & {
  format: TournamentDetail['format'];
  championId: string | null | undefined;
};

export const isSingleTableFormat = (format: TournamentDetail['format']) =>
  format === 'LEAGUE' || format === 'CHAMPIONS';

export const getStandingsTitle = (format: TournamentDetail['format']) => {
  if (format === 'LEAGUE') return 'Classificação';
  if (format === 'CHAMPIONS') return 'Classificação · fase de liga';
  return 'Grupos';
};

export const getStandingZone =
  ({ championId, qualifyCount, directCount, byeTeamIds }: ZoneParameters) =>
  (standing: StandingWithOwner, index: number): StandingZone => {
    if (standing.teamId === championId) return 'champion';
    if (qualifyCount === null || index >= qualifyCount) return null;
    if (byeTeamIds.has(standing.teamId)) return 'direct';
    if (directCount !== null && index < directCount) return 'direct';
    return 'qualified';
  };

// CHAMPIONS: a tabela única é cortada em três faixas.
export const getChampionsDivider =
  ({ qualifyCount, directCount }: QualificationZones) =>
  (index: number): DataTableGroupRow | undefined => {
    if (qualifyCount === null) return undefined;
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

const getZoneLegend = ({
  format,
  qualifyCount,
  byeTeamIds,
}: LegendParameters): StandingsLegendItem[] => {
  if (qualifyCount === null || format === 'LEAGUE') return [];
  if (format === 'CHAMPIONS')
    return [
      { zone: 'direct', label: 'Direto às quartas' },
      { zone: 'qualified', label: 'Playoff' },
    ];
  return [
    ...(byeTeamIds.size > 0
      ? [{ zone: 'direct' as const, label: 'Bye — avança direto' }]
      : []),
    { zone: 'qualified', label: 'Classificado' },
  ];
};

export const getStandingsLegend = (
  parameters: LegendParameters,
): StandingsLegendItem[] => [
  ...getZoneLegend(parameters),
  ...(parameters.championId
    ? [{ zone: 'champion' as const, label: 'Campeão' }]
    : []),
];

export const formatGoalDifference = (value: number) =>
  value > 0 ? `+${value}` : `${value}`;
