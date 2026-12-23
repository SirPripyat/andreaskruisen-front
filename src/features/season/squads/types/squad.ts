import type { Confederation } from '@/features/season/tournaments';

export type Squad = {
  id: string;
  seasonId: string;
  userId: string;
  teamId: string;
  createdAt: string;
};

export type SeasonSquad = Squad & {
  user: { id: string; name: string };
  team: {
    id: string;
    name: string;
    crestUrl: string;
    // country.confederation: região do clube (null se a liga não tem país).
    league: {
      id: string;
      name: string;
      country: { confederation: Confederation | null } | null;
    };
  };
};
