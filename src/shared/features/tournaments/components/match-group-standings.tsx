import type { MatchDetail } from '@/features/season/tournaments';
import {
  useTournament,
  useTournamentGroup,
} from '@/features/season/tournaments';
import { useQualificationZones } from '../hooks';
import { GroupStandingsTable } from './group-standings-table/group-standings-table';

type MatchGroupStandingsProps = {
  tournamentId: string;
  match: MatchDetail;
};

export const MatchGroupStandings = ({
  tournamentId,
  match,
}: MatchGroupStandingsProps) => {
  const { data: situation } = useTournamentGroup(
    tournamentId,
    match.groupLabel ?? undefined,
  );
  const { data: tournament } = useTournament(tournamentId);
  // Mesma regra de zonas usada no tab de Grupos (ver
  // TournamentGroupStandings).
  const { qualifyCount, directCount, byeTeamIds } =
    useQualificationZones(tournamentId);

  if (match.phaseType !== 'GROUP' || !match.groupLabel) return null;
  if (!situation) return null;

  return (
    <div className="flex flex-col gap-2 pt-4">
      <span className="font-medium text-muted-foreground text-xs uppercase">
        {tournament?.format === 'CHAMPIONS'
          ? 'Classificação da fase de liga'
          : `Classificação do grupo ${match.groupLabel}`}
      </span>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto px-4 py-2">
          <GroupStandingsTable
            standings={situation.standings}
            qualifyCount={qualifyCount}
            byeTeamIds={byeTeamIds}
            directCount={directCount}
          />
        </div>
      </div>
    </div>
  );
};
