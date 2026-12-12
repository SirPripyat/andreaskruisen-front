import {
  ChevronsRightIcon,
  ExternalLinkIcon,
  FlagIcon,
  Loader2Icon,
  Trash2Icon,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import {
  DeleteTournamentDialog,
  FinishTournamentDialog,
  isDecisivePhase,
  type Tournament,
  useAdvancePhase,
  useTournament,
} from '@/features/season/tournaments';
import { cn, formatDate } from '@/lib';
import {
  getTournamentStatus,
  TOURNAMENT_FORMAT_SHORT_LABELS,
  type TournamentStatus,
} from '../utils';

const STATUS_LABELS: Record<TournamentStatus, string> = {
  live: 'Em andamento',
  pending: 'Não iniciado',
  done: 'Encerrado',
};

const ACTION_ROW_CLASSES =
  'flex min-h-13 w-full items-center gap-3 px-4 text-left font-medium text-[15px] active:bg-muted [&_svg]:size-5 [&_svg]:shrink-0';

type PhaseActionRowProps = {
  tournament: Tournament;
  onAdvanced: () => void;
  onFinish: () => void;
};

// Avançar fase / finalizar torneio: só aparece com o torneio em andamento e
// fica desabilitado até todas as partidas da fase atual serem disputadas.
const PhaseActionRow = ({
  tournament,
  onAdvanced,
  onFinish,
}: PhaseActionRowProps) => {
  const { data: dashboard } = useTournament(tournament.id);
  const { mutate: advancePhase, isPending: isAdvancing } = useAdvancePhase(
    tournament.id,
  );
  const { format, currentPhase, finishedAt } = tournament;

  if (finishedAt || !currentPhase || !dashboard) return null;

  const decisive = isDecisivePhase(format, currentPhase.name);
  const allPlayed =
    dashboard.totalMatches > 0 &&
    dashboard.playedMatches === dashboard.totalMatches;
  const phaseName = currentPhase.name.toLowerCase();

  const handleAdvance = () =>
    advancePhase(currentPhase.id, {
      onSuccess: () => {
        toast.success('Fase avançada — a próxima rodada já foi gerada.');
        onAdvanced();
      },
    });

  return (
    <button
      type={'button'}
      disabled={!allPlayed || isAdvancing}
      onClick={decisive ? onFinish : handleAdvance}
      className={cn(ACTION_ROW_CLASSES, 'py-2.5 disabled:opacity-50')}
    >
      {isAdvancing ? (
        <Loader2Icon className={'animate-spin'} />
      ) : decisive ? (
        <FlagIcon />
      ) : (
        <ChevronsRightIcon />
      )}
      <span className={'flex min-w-0 flex-col'}>
        {decisive ? 'Finalizar torneio' : 'Avançar fase'}
        {!allPlayed && (
          <span className={'font-normal text-muted-foreground text-xs'}>
            {decisive
              ? `Dispute a ${phaseName} para encerrar o torneio.`
              : `Dispute as partidas da ${phaseName} para liberar a próxima fase.`}
          </span>
        )}
      </span>
    </button>
  );
};

type TournamentActionsContentProps = {
  tournament: Tournament;
  onClose: () => void;
  onDelete: () => void;
  onFinish: () => void;
  hideOpenLink?: boolean;
};

const TournamentActionsContent = ({
  tournament,
  onClose,
  onDelete,
  onFinish,
  hideOpenLink,
}: TournamentActionsContentProps) => {
  const status = getTournamentStatus(tournament);

  const stats = [
    { label: 'Fase', value: tournament.currentPhase?.name ?? '—' },
    { label: 'Status', value: STATUS_LABELS[status] },
    { label: 'Criado', value: formatDate(tournament.createdAt) },
  ];

  return (
    <>
      <BottomSheetHeader
        title={tournament.name}
        description={`${TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format]} · ${tournament.maxTeams} times`}
      />

      <BottomSheetBody className={'flex flex-col gap-4 pb-4'}>
        <dl className={'grid grid-cols-3 gap-2'}>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={
                'flex min-w-0 flex-col gap-0.5 rounded-xl bg-muted/50 px-3 py-2.5'
              }
            >
              <dt
                className={
                  'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider'
                }
              >
                {stat.label}
              </dt>
              <dd
                className={cn(
                  'truncate font-semibold text-sm',
                  stat.label === 'Status' && status === 'live' && 'text-accent',
                )}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div
          className={
            'flex flex-col divide-y overflow-hidden rounded-2xl border'
          }
        >
          {!hideOpenLink && (
            <Link
              to={`/tournaments/${tournament.id}`}
              onClick={onClose}
              className={ACTION_ROW_CLASSES}
            >
              <ExternalLinkIcon />
              {'Abrir torneio'}
            </Link>
          )}
          <PhaseActionRow
            tournament={tournament}
            onAdvanced={onClose}
            onFinish={onFinish}
          />
        </div>

        <button
          type={'button'}
          onClick={onDelete}
          className={cn(
            ACTION_ROW_CLASSES,
            'justify-center rounded-2xl bg-accent-surface font-semibold text-accent active:bg-accent-surface/70',
          )}
        >
          <Trash2Icon />
          {'Excluir torneio'}
        </button>
      </BottomSheetBody>
    </>
  );
};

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
            tournamentId={target.id}
            tournamentName={target.name}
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
