import type { TournamentListItem } from '@/features/season/tournaments';

const pickFeatured = (ongoing: TournamentListItem[]) =>
  ongoing.find((tournament) => tournament.myStanding?.status === 'ALIVE') ??
  ongoing[0];

export const useFeaturedTournament = (
  tournaments: TournamentListItem[] | undefined,
) => {
  const myOngoing = (tournaments ?? []).filter(
    (tournament) => tournament.isParticipating && !tournament.finishedAt,
  );
  const featured = pickFeatured(myOngoing);

  return {
    featured,
    otherOngoing: myOngoing.filter(
      (tournament) => tournament.id !== featured?.id,
    ),
  };
};
