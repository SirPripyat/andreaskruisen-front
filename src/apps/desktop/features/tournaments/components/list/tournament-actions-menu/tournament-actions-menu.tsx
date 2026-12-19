import {
  ArrowUpRightIcon,
  EyeIcon,
  MoreHorizontalIcon,
  Trash2Icon,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui';
import type { TournamentListItem } from '@/features/season/tournaments';
import {
  DeleteTournamentDialog,
  FinishTournamentDialog,
} from '@/shared/features/tournaments';
import { TournamentActionsMenuHeader } from './tournament-actions-menu-header';
import { TournamentPhaseMenuItem } from './tournament-phase-menu-item';

type FollowUpAction = 'delete' | 'finish';

export const TournamentActionsMenu = ({
  tournament,
}: {
  tournament: TournamentListItem;
}) => {
  const [followUp, setFollowUp] = useState<FollowUpAction>();

  const onFollowUpOpenChange = (open: boolean) => {
    if (!open) setFollowUp(undefined);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant={'ghost'}
              size={'icon-lg'}
              aria-label={`Ações para ${tournament.name}`}
            >
              <MoreHorizontalIcon className={'size-4.5'} />
            </Button>
          }
        />

        <DropdownMenuContent align={'end'} className={'w-75'}>
          <TournamentActionsMenuHeader tournament={tournament} />
          <DropdownMenuSeparator className={'mt-0'} />

          {!tournament.finishedAt && tournament.currentPhase && (
            <>
              <TournamentPhaseMenuItem
                tournament={tournament}
                onFinish={() => setFollowUp('finish')}
              />
              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuItem
            render={<Link to={`/tournaments/${tournament.id}`} />}
          >
            <EyeIcon />
            <span className={'flex-1'}>{'Abrir torneio'}</span>
            <ArrowUpRightIcon className={'size-3.5'} />
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            variant={'destructive'}
            onClick={() => setFollowUp('delete')}
          >
            <Trash2Icon />
            {'Excluir torneio…'}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteTournamentDialog
        tournament={tournament}
        open={followUp === 'delete'}
        onOpenChange={onFollowUpOpenChange}
      />
      <FinishTournamentDialog
        tournamentId={tournament.id}
        open={followUp === 'finish'}
        onOpenChange={onFollowUpOpenChange}
      />
    </>
  );
};
