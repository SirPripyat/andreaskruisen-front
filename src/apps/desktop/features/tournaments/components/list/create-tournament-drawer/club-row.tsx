import { ArrowLeftRightIcon, PlusIcon } from 'lucide-react';
import { Button, OverallRatingBadge, TeamCrest } from '@/components';
import type { TeamWithRatings } from '@/features/admin/teams';
import { cn } from '@/lib';
import { ConfederationDot } from './confederation-dot';

type ClubRowAction = 'add' | 'swap' | 'blocked';

type ClubRowProps = {
  team: TeamWithRatings;
  // Pote estimado no CHAMPIONS.
  pot?: number;
  action: ClubRowAction;
  onClick: () => void;
};

const ACTION_LABELS: Record<ClubRowAction, string> = {
  add: 'Adicionar',
  swap: 'Trocar por',
  blocked: 'Elenco cheio, não dá pra adicionar',
};

export const ClubRow = ({ team, pot, action, onClick }: ClubRowProps) => (
  <li
    className={
      'flex h-11 items-center gap-2.5 rounded-[10px] border pr-1 pl-2.5'
    }
  >
    <ConfederationDot confederation={team.confederation} />
    <TeamCrest size={'sm'} crestUrl={team.crestUrl} name={team.name} />
    <span className={'min-w-0 flex-1 truncate font-medium text-sm'}>
      {team.name}
    </span>
    {pot !== undefined && (
      <span className={'shrink-0 font-mono text-[11px] text-muted-foreground'}>
        {`pote ${pot}`}
      </span>
    )}
    <OverallRatingBadge rating={team.averageOverallRating} />
    <Button
      type={'button'}
      variant={'ghost'}
      size={'icon'}
      aria-label={`${ACTION_LABELS[action]} ${team.name}`}
      disabled={action === 'blocked'}
      onClick={onClick}
      className={cn(action === 'swap' ? 'text-info' : 'text-accent')}
    >
      {action === 'swap' ? <ArrowLeftRightIcon /> : <PlusIcon />}
    </Button>
  </li>
);
