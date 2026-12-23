import { useQueryClient } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import type { TeamWithRatings } from '@/features/admin/teams';
import { getClub } from '@/features/season/clubs';
import { assignSquad, type SeasonSquad } from '@/features/season/squads';
import type { SelectedTeamEntry } from '@/features/season/tournaments';
import { pluralize, queryKeys } from '@/lib';

export const useTournamentRoster = () => {
  const queryClient = useQueryClient();
  const [selectedTeams, setSelectedTeams] = useState<
    Map<string, SelectedTeamEntry>
  >(new Map());
  const [isLinkingTeams, setIsLinkingTeams] = useState(false);
  const hasSeededSquadsRef = useRef(false);
  const preexistingSquadsRef = useRef<Set<string>>(new Set());

  // Chamado pelo próprio RosterStep quando ele busca o elenco atual da
  // temporada — como esse componente só monta no step 3, a busca e a semeadura
  // só acontecem quando o usuário de fato chega lá. O ref garante que, se o
  // usuário voltar e revisitar o step, não sobrescrevemos edições já feitas.
  const seedFromSquads = (squads: SeasonSquad[]) => {
    if (hasSeededSquadsRef.current || squads.length === 0) return;
    hasSeededSquadsRef.current = true;
    preexistingSquadsRef.current = new Set(
      squads.map((squad) => `${squad.teamId}:${squad.userId}`),
    );
    setSelectedTeams(
      new Map(
        squads.map((squad) => [
          squad.teamId,
          {
            team: {
              id: squad.team.id,
              name: squad.team.name,
              crestUrl: squad.team.crestUrl,
              league: {
                id: squad.team.league.id,
                name: squad.team.league.name,
                logoUrl: '',
              },
              confederation: squad.team.league.country?.confederation ?? null,
              formation: null,
              averageOverallRating: null,
              averageDefenseRating: null,
              averageMidfieldRating: null,
              averageAttackRating: null,
            },
            ownerId: squad.userId,
          },
        ]),
      ),
    );

    // O /squads não traz overall: sem isso os times dos participantes caem
    // no fim da ordenação (ex.: todos no último pote do CHAMPIONS). Busca os
    // dados do clube e completa quem ainda estiver no elenco.
    Promise.all(
      squads.map((squad) => getClub(squad.teamId).catch(() => null)),
    ).then((clubs) =>
      setSelectedTeams((current) => {
        const next = new Map(current);
        for (const club of clubs) {
          const entry = club && next.get(club.id);
          if (!club || !entry) continue;
          next.set(club.id, {
            ...entry,
            team: {
              ...entry.team,
              league: club.league,
              confederation: club.confederation ?? entry.team.confederation,
              formation: club.formation,
              averageOverallRating: club.averageOverallRating,
              averageDefenseRating: club.averageDefenseRating,
              averageMidfieldRating: club.averageMidfieldRating,
              averageAttackRating: club.averageAttackRating,
            },
          });
        }
        return next;
      }),
    );
  };

  const selectTeam = (team: TeamWithRatings) => {
    setSelectedTeams((current) => new Map(current).set(team.id, { team }));
  };

  const removeTeam = (teamId: string) => {
    setSelectedTeams((current) => {
      const next = new Map(current);
      next.delete(teamId);
      return next;
    });
  };

  const linkOwners = (seasonId: string, entries: SelectedTeamEntry[]) => {
    const ownerEntries = entries.filter(
      (entry) =>
        entry.ownerId &&
        !preexistingSquadsRef.current.has(`${entry.team.id}:${entry.ownerId}`),
    );

    if (ownerEntries.length === 0) return Promise.resolve();

    setIsLinkingTeams(true);

    return Promise.allSettled(
      ownerEntries.map((entry) =>
        assignSquad(seasonId, {
          userId: entry.ownerId as string,
          teamId: entry.team.id,
        }),
      ),
    ).then((ownerResults) => {
      setIsLinkingTeams(false);

      queryClient.invalidateQueries({ queryKey: queryKeys.squads });

      const ownerFailures = ownerResults.filter((r) => r.status === 'rejected');
      if (ownerFailures.length > 0) {
        toast.error(
          `${ownerFailures.length} ${pluralize(ownerFailures.length, 'dono', 'donos')} de time não ${pluralize(ownerFailures.length, 'pôde', 'puderam')} ser ${pluralize(ownerFailures.length, 'vinculado', 'vinculados')}.`,
        );
      }
    });
  };

  const resetRoster = () => {
    setSelectedTeams(new Map());
    hasSeededSquadsRef.current = false;
    preexistingSquadsRef.current = new Set();
  };

  return {
    selectedTeams,
    selectTeam,
    removeTeam,
    linkOwners,
    isLinkingTeams,
    resetRoster,
    seedFromSquads,
  };
};
