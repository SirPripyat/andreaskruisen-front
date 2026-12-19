import { ExternalLinkIcon, Trash2Icon } from 'lucide-react';
import { Link } from 'react-router';
import { BottomSheetBody, BottomSheetHeader } from '@/apps/mobile/components';
import { Button } from '@/components/ui';
import {
  getTournamentStatus,
  TOURNAMENT_FORMAT_SHORT_LABELS,
  TOURNAMENT_STATUS_LABELS,
  type Tournament,
} from '@/features/season/tournaments';
import { cn, formatDate } from '@/lib';
import { ACTION_ROW_CLASSES } from '../../../constants';
import { PhaseActionRow } from './phase-action-row';

// Avançar fase / finalizar torneio: só aparece com o torneio em andamento e
// fica desabilitado até todas as partidas da fase atual serem disputadas.
export type TournamentActionsContentProps = {
  tournament: Tournament;
  onClose: () => void;
  onDelete: () => void;
  onFinish: () => void;
  hideOpenLink?: boolean;
};

export const TournamentActionsContent = ({
  tournament,
  onClose,
  onDelete,
  onFinish,
  hideOpenLink,
}: TournamentActionsContentProps) => {
  const status = getTournamentStatus(tournament);

  const stats = [
    { label: 'Fase', value: tournament.currentPhase?.name ?? '—' },
    { label: 'Status', value: TOURNAMENT_STATUS_LABELS[status] },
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

        <Button
          variant={'unstyled'}
          type={'button'}
          onClick={onDelete}
          className={cn(
            ACTION_ROW_CLASSES,
            'justify-center rounded-2xl bg-accent-surface font-semibold text-accent active:bg-accent-surface/70',
          )}
        >
          <Trash2Icon />
          {'Excluir torneio'}
        </Button>
      </BottomSheetBody>
    </>
  );
};
