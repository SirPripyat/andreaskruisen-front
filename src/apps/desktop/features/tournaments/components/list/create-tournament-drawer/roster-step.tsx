import { useEffect } from 'react';
import { useSeasonSquads } from '@/features/season/squads';
import type { useCreateTournamentForm } from '@/shared/features/tournaments';
import { ChampionsRoster } from './champions-roster';
import { StandardRoster } from './standard-roster';

type RosterStepProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

export const RosterStep = ({ wizard }: RosterStepProps) => {
  const { seedFromSquads, isChampions, maxTeamsNumber } = wizard;
  const { data: seasonSquads } = useSeasonSquads();

  // Os times com dono na temporada já entram no elenco.
  useEffect(() => {
    if (seasonSquads) seedFromSquads(seasonSquads);
  }, [seasonSquads, seedFromSquads]);

  if (maxTeamsNumber === undefined) return null;
  if (isChampions)
    return <ChampionsRoster wizard={wizard} maxTeams={maxTeamsNumber} />;
  return <StandardRoster wizard={wizard} maxTeams={maxTeamsNumber} />;
};
