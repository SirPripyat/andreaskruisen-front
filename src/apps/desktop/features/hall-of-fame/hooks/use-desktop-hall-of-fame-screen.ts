import { useState } from 'react';
import { useSelectedSeason } from '@/features/admin/seasons';
import { useMe } from '@/features/auth';
import {
  useHallOfFame,
  useHallOfFameCampaigns,
  useHallOfFameChampions,
  useHallOfFamePlayers,
  useHallOfFameRecords,
  useHallOfFameTitles,
} from '@/features/season/hall-of-fame';
import {
  TOURNAMENT_FORMAT_SHORT_LABELS,
  TOURNAMENT_FORMATS,
  type TournamentFormat,
} from '@/features/season/tournaments';
import { pluralize } from '@/lib';

// Cada seção tem seu próprio endpoint, então carrega (e falha) sozinha;
// só a galeria de campeões segura a página, porque sem edição encerrada
// não há nada pra mostrar.
export const useDesktopHallOfFameScreen = () => {
  const { selectedSeason } = useSelectedSeason();
  const { data: me } = useMe();
  const [format, setFormat] = useState<TournamentFormat>(TOURNAMENT_FORMATS[0]);

  const champions = useHallOfFameChampions(format);
  const titles = useHallOfFameTitles(format);
  const players = useHallOfFamePlayers(format);
  const records = useHallOfFameRecords(format);
  const campaigns = useHallOfFameCampaigns(format);
  const leaders = useHallOfFame(format);

  const editionsCount = champions.data?.length ?? 0;

  const kicker = [
    selectedSeason?.name && `Temporada ${selectedSeason.name}`,
    champions.data &&
      `${editionsCount} ${pluralize(editionsCount, 'edição encerrada', 'edições encerradas')}`,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    kicker,
    format,
    setFormat,
    formatLabel: TOURNAMENT_FORMAT_SHORT_LABELS[format],
    // Liga decide campeão e vice na tabela: sem mata-mata, semifinal nem final.
    hasKnockout: format !== 'LEAGUE',
    meId: me?.id,
    myTeamId: me?.teamId,
    champions,
    titles,
    players,
    records,
    campaigns,
    leaders,
    hasEditions: editionsCount > 0,
  };
};
