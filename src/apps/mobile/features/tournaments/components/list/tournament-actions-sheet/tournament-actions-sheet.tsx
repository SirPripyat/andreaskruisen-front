import { useState } from 'react';
import { BottomSheet } from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import type { Tournament } from '@/features/season/tournaments';
import {
  DeleteTournamentDialog,
  FinishTournamentDialog,
} from '@/shared/features/tournaments';
import { TournamentActionsContent } from './tournament-actions-content';

// Avançar fase / finalizar torneio: só aparece com o torneio em andamento e
// fica desabilitado até todas as partidas da fase atual serem disputadas.
type TournamentActionsSheetProps = {
  // Abre com `handle.openWithPayload(tournament)`.
  handle: SheetHandle<Tournament>;
  // Detalhe do torneio: sem o atalho "Abrir torneio" e com redirecionamento
  // depois de excluir (a tela atual deixa de existir).
  hideOpenLink?: boolean;
  onDeleted?: () => void;
};

type FollowUpAction = 'delete' | 'finish';

// Excluir/encerrar ainda são os componentes compartilhados com o desktop
// (controlados por open/onOpenChange), então o torneio alvo fica guardado
// aqui depois que o sheet de ações fecha.
export const TournamentActionsSheet = ({
  handle,
  hideOpenLink,
  onDeleted,
}: TournamentActionsSheetProps) => {
  const [target, setTarget] = useState<Tournament>();
  const [followUp, setFollowUp] = useState<FollowUpAction>();

  const startFollowUp = (tournament: Tournament, action: FollowUpAction) => {
    handle.close();
    setTarget(tournament);
    setFollowUp(action);
  };

  const onFollowUpOpenChange = (open: boolean) => {
    if (!open) setFollowUp(undefined);
  };

  return (
    <>
      <BottomSheet handle={handle}>
        {(tournament) =>
          tournament && (
            <TournamentActionsContent
              tournament={tournament}
              onClose={() => handle.close()}
              onDelete={() => startFollowUp(tournament, 'delete')}
              onFinish={() => startFollowUp(tournament, 'finish')}
              hideOpenLink={hideOpenLink}
            />
          )
        }
      </BottomSheet>

      {target && (
        <>
          <DeleteTournamentDialog
            tournament={target}
            open={followUp === 'delete'}
            onOpenChange={onFollowUpOpenChange}
            onDeleted={onDeleted}
          />
          <FinishTournamentDialog
            tournamentId={target.id}
            open={followUp === 'finish'}
            onOpenChange={onFollowUpOpenChange}
          />
        </>
      )}
    </>
  );
};
