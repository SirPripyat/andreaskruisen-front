import { TeamCrest } from '@/components';
import type { BracketSlotSide } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { ROW_CLASS } from '../../../constants';
import { EmptySlot } from './empty-slot';

type SideRowProps = {
  side: BracketSlotSide;
  isMine: boolean;
};

export const SideRow = ({ side, isMine }: SideRowProps) =>
  side.team ? (
    <span className={ROW_CLASS}>
      <TeamCrest
        size={'xl'}
        crestUrl={side.team.crestUrl}
        name={side.team.name}
        className={'p-1.5'}
      />
      <span className={cn('min-w-0 truncate', isMine && 'text-accent')}>
        {side.team.name}
      </span>
    </span>
  ) : (
    <span className={cn(ROW_CLASS, 'text-muted-foreground italic')}>
      <EmptySlot />
      <span className={'min-w-0 truncate'}>{side.label}</span>
    </span>
  );
