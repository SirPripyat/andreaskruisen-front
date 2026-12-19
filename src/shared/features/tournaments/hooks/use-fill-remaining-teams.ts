import { useState } from 'react';
import { toast } from 'sonner';
import type { TeamWithRatings } from '@/features/admin/teams';
import { listClubs } from '@/features/season/clubs';
import { getErrorMessage } from '@/lib';

type UseFillRemainingTeamsParams = {
  selectedTeamIds: ReadonlySet<string>;
  maxTeams: number | undefined;
  onSelect: (team: TeamWithRatings) => void;
};

// "+N melhores": completa as vagas abertas com os clubes de maior overall
// que ainda não estão no elenco.
export const useFillRemainingTeams = ({
  selectedTeamIds,
  maxTeams,
  onSelect,
}: UseFillRemainingTeamsParams) => {
  const [isFilling, setIsFilling] = useState(false);
  const remaining =
    maxTeams !== undefined ? Math.max(0, maxTeams - selectedTeamIds.size) : 0;

  const fillRemaining = () => {
    if (maxTeams === undefined || remaining <= 0) return;

    setIsFilling(true);

    return listClubs({
      page: 1,
      pageSize: maxTeams,
      sortBy: 'averageOverallRating',
      sortOrder: 'desc',
    })
      .then((result) => {
        result.data
          .filter((team) => !selectedTeamIds.has(team.id))
          .slice(0, remaining)
          .forEach((team) => {
            onSelect(team);
          });
      })
      .catch((err) => {
        toast.error(
          getErrorMessage(err, 'Não foi possível completar os times.'),
        );
      })
      .finally(() => {
        setIsFilling(false);
      });
  };

  return { remaining, isFilling, fillRemaining };
};
