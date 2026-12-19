import type {
  RosterAutoOrigin,
  SelectedTeamEntry,
} from '@/features/season/tournaments';
// Pior automático (menor overall) — é quem cede a vaga quando o usuário
// escolhe um time à mão com o elenco cheio.
export const getSwapCandidate = (
  entries: SelectedTeamEntry[],
  origins: ReadonlyMap<string, RosterAutoOrigin>,
): SelectedTeamEntry | undefined =>
  entries
    .filter((entry) => origins.has(entry.team.id))
    .sort(
      (a, b) =>
        (a.team.averageOverallRating ?? 0) - (b.team.averageOverallRating ?? 0),
    )[0];
