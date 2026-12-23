import { XIcon } from 'lucide-react';
import { OverallRatingBadge, TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type {
  RosterAutoOrigin,
  SelectedTeamEntry,
} from '@/features/season/tournaments';
import { RosterOriginBadge } from './roster-origin-badge';
import { TeamOwnerName } from './team-owner-name';

export type RosterTeamRowProps = {
  entry: SelectedTeamEntry;
  origin: RosterAutoOrigin | undefined;
  onRemove: (teamId: string) => void;
};

export const RosterTeamRow = ({
  entry: { team, ownerId },
  origin,
  onRemove,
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
    <TeamOwnerName ownerId={ownerId} className={'max-w-28'} />
    {/* Time com dono (participante) não sai do elenco. */}
    {!ownerId && (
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
    )}
  </li>
);
