import { useMe } from '@/features/auth';
import {
  type TournamentDetail,
  useTournamentSituation,
} from '@/features/season/tournaments';
import { useQualificationZones } from '@/shared/features/tournaments';
import {
  getChampionsDivider,
  getStandingsLegend,
  getStandingsTitle,
  getStandingZone,
  isSingleTableFormat,
} from '../utils';

const GROUP_PHASE_ORDER = 1;

export const useStandingsTab = (tournament: TournamentDetail) => {
  const { data: me } = useMe();
  const { data: situation, isPending } = useTournamentSituation(tournament.id, {
    round: GROUP_PHASE_ORDER,
  });
  const zones = useQualificationZones(tournament.id);

  const { format } = tournament;
  const championId = tournament.finishedAt ? tournament.champion?.id : null;

  const groups = Object.entries(situation?.groups ?? {}).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  return {
    isPending,
    groups,
    myTeamId: me?.teamId,
    title: getStandingsTitle(format),
    isSingleTable: isSingleTableFormat(format),
    legend: getStandingsLegend({ ...zones, format, championId }),
    getZone: getStandingZone({ ...zones, championId }),
    getDivider: format === 'CHAMPIONS' ? getChampionsDivider(zones) : undefined,
  };
};
