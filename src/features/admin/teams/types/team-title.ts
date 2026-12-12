// Mesmos valores de TournamentFormat (ver src/features/tournaments/api) —
// duplicado aqui pra não criar um import cruzado entre as camadas de api
// dos dois features, só pra um union de 4 valores.
export type TeamTitle = {
  tournamentId: string;
  tournamentName: string;
  format: 'LEAGUE' | 'KNOCKOUT' | 'GROUP_STAGE_KNOCKOUT' | 'CHAMPIONS';
  seasonId: string;
  seasonName: string;
};
