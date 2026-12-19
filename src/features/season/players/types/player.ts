import type {
  PlayerPosition,
  PlayerRating,
  PlayerStats,
} from '@/features/admin/players';
import type { SeasonTeam } from '@/features/admin/teams';

export type PlayerDetail = {
  id: string;
  eaId: number;
  name: string;
  photoUrl: string;
  birthdate: string;
  preferredFoot: string;
  team: SeasonTeam;
  nationality: { id: string; name: string; flagUrl: string };
  positions: PlayerPosition[];
  latestRating: PlayerRating | null;
  stats: PlayerStats;
  isFavorite: boolean;
};
