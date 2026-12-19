import { XIcon } from 'lucide-react';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type {
  RosterAutoOrigin,
  SelectedTeamEntry,
} from '@/features/season/tournaments';
import { RosterOriginBadge } from './roster-origin-badge';
import { TeamOwnerSelect } from './team-owner-select';

export type TeamCardProps = {
  entry: SelectedTeamEntry;
  origin: RosterAutoOrigin | undefined;
  usedOwnerIds: Set<string>;
  onRemove: (teamId: string) => void;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
};

export const TeamCard = ({
  entry: { team, ownerId },
  origin,
  usedOwnerIds,
  onRemove,
  onOwnerChange,
}: TeamCardProps) => (
  <div className={'flex flex-col gap-1.5 rounded-lg border bg-surface p-2'}>
    <div className={'flex items-center gap-2'}>
      <TeamCrest size={'sm'} crestUrl={team.crestUrl} />
      <span className={'min-w-0 flex-1 truncate font-semibold text-xs'}>
        {team.name}
      </span>
      <RosterOriginBadge origin={origin} className={'px-1 text-[9px]'} />
      <Button
        type={'button'}
        variant={'ghost'}
        size={'icon-xs'}
        onClick={() => onRemove(team.id)}
        aria-label={`Remover ${team.name}`}
      >
        <XIcon />
      </Button>
    </div>
    <TeamOwnerSelect
      teamId={team.id}
      ownerId={ownerId}
      usedOwnerIds={usedOwnerIds}
      onOwnerChange={onOwnerChange}
      triggerClassName={'h-6 w-full min-w-0 px-1.5 text-[11px]'}
    />
  </div>
);
