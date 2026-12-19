import { CalendarIcon, PencilIcon, TrophyIcon } from 'lucide-react';
import { HighlightPanel } from '@/components';
import { Button } from '@/components/ui';
import { useMe } from '@/features/auth';
import type {
  TournamentChampion,
  TournamentDetail,
} from '@/features/season/tournaments';
import { describeMatchStage } from '../../../utils';

type SideContentProps = {
  tournament: TournamentDetail;
  champion: TournamentChampion | null;
  onRegisterGoals: (matchId: string) => void;
};

const PANEL_CLASS = 'min-w-0 flex-1/3 rounded-r-2xl';

export const SideContent = ({
  tournament,
  champion,
  onRegisterGoals,
}: SideContentProps) => {
  const { data: me } = useMe();
  const { myCampaign } = tournament;

  if (tournament.finishedAt && !champion)
    return (
      <HighlightPanel.Root
        tone={'neutral'}
        centered={true}
        className={PANEL_CLASS}
      >
        <HighlightPanel.Icon icon={TrophyIcon} />
        <HighlightPanel.Title>{'Torneio encerrado'}</HighlightPanel.Title>
      </HighlightPanel.Root>
    );

  if (tournament.finishedAt && champion)
    return (
      <HighlightPanel.Root
        tone={'gold'}
        centered={true}
        className={PANEL_CLASS}
      >
        <HighlightPanel.Kicker strong={true}>{'Campeão'}</HighlightPanel.Kicker>
        <HighlightPanel.Icon icon={TrophyIcon} strong={true} />
        <HighlightPanel.Team team={champion} className={'flex-none'} />
        {champion.owner && (
          <span className={'font-semibold text-sm'}>
            {champion.owner.id === me?.id ? 'Você' : champion.owner.name}
          </span>
        )}
      </HighlightPanel.Root>
    );

  if (!tournament.currentPhase)
    return (
      <HighlightPanel.Root
        tone={'neutral'}
        centered={true}
        className={PANEL_CLASS}
      >
        <HighlightPanel.Icon icon={CalendarIcon} />
        <HighlightPanel.Title>{'Sem jogos ainda'}</HighlightPanel.Title>
        <HighlightPanel.Hint className={'max-w-65'}>
          {'Os jogos aparecem aqui quando a primeira fase for gerada.'}
        </HighlightPanel.Hint>
      </HighlightPanel.Root>
    );

  const myMatch = myCampaign.nextMatch;

  if (!myMatch)
    return (
      <HighlightPanel.Root className={PANEL_CLASS}>
        <HighlightPanel.Kicker>{'Próximo jogo'}</HighlightPanel.Kicker>
        <div
          className={
            'flex flex-1 flex-col items-center justify-center gap-2 text-center'
          }
        >
          <HighlightPanel.Title>
            {'Nenhuma partida agendada'}
          </HighlightPanel.Title>
          <HighlightPanel.Hint className={'max-w-65'}>
            {myCampaign.myStanding?.status === 'ELIMINATED'
              ? 'Seu time já foi eliminado — acompanhe o resto do torneio pelas abas.'
              : 'O próximo jogo aparece quando a fase seguinte for gerada.'}
          </HighlightPanel.Hint>
        </div>
      </HighlightPanel.Root>
    );

  const isHome = myMatch.homeTeam.id === me?.teamId;

  return (
    <HighlightPanel.Root className={PANEL_CLASS}>
      <div className={'flex flex-col gap-1'}>
        <HighlightPanel.Kicker strong={true}>
          {myMatch.awayTeam
            ? `Próximo jogo · ${isHome ? 'Casa' : 'Fora'}`
            : 'Próximo jogo'}
        </HighlightPanel.Kicker>
        <HighlightPanel.Hint className={'truncate'}>
          {describeMatchStage(myMatch)}
        </HighlightPanel.Hint>
      </div>

      <HighlightPanel.Matchup home={myMatch.homeTeam} away={myMatch.awayTeam} />

      {myMatch.awayTeam && (
        <Button
          variant={'unstyled'}
          type={'button'}
          onClick={() => onRegisterGoals(myMatch.id)}
          className={
            'inline-flex min-h-11 items-center gap-1.5 self-center font-semibold text-[13px] hover:underline'
          }
        >
          <PencilIcon className={'size-3.5'} />
          {'Registrar placar'}
        </Button>
      )}
    </HighlightPanel.Root>
  );
};
