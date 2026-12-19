import { XIcon } from 'lucide-react';
import { OverallRatingBadge, TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type {
  RosterAutoOrigin,
  SelectedTeamEntry,
} from '@/features/season/tournaments';
import { RosterOriginBadge } from './roster-origin-badge';
import { TeamOwnerSelect } from './team-owner-select';

export type RosterTeamRowProps = {
  entry: SelectedTeamEntry;
  origin: RosterAutoOrigin | undefined;
  usedOwnerIds: Set<string>;
  onRemove: (teamId: string) => void;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
};

export const RosterTeamRow = ({
  entry: { team, ownerId },
  origin,
  usedOwnerIds,
  onRemove,
  onOwnerChange,
}: RosterTeamRowProps) => (
  <li
    className={
      'flex min-h-11 items-center gap-2 rounded-lg border bg-surface py-1 pr-1 pl-2.5'
    }
  >
    <TeamCrest size={'md'} crestUrl={team.crestUrl} />
    <span className={'min-w-0 flex-1 truncate font-semibold text-sm'}>
      {team.name}
    </span>
    <RosterOriginBadge origin={origin} />
    <OverallRatingBadge rating={team.averageOverallRating} />
    <TeamOwnerSelect
      teamId={team.id}
      ownerId={ownerId}
      usedOwnerIds={usedOwnerIds}
      onOwnerChange={onOwnerChange}
      triggerClassName={'h-9 w-24 px-2 text-xs @xl:h-8 @xl:w-28'}
    />
    <Button
      type={'button'}
      variant={'ghost'}
      size={'icon'}
      onClick={() => onRemove(team.id)}
      aria-label={`Remover ${team.name}`}
      className={'shrink-0'}
    >
      <XIcon />
    </Button>
  </li>
);
