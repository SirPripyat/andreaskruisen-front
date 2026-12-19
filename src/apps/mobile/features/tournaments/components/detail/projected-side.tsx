import { TeamCrest } from '@/components';
import type { BracketSlotSide } from '@/features/season/tournaments';

export const ProjectedSide = ({ side }: { side: BracketSlotSide }) => (
  <div className={'flex items-center gap-2.5'}>
    {side.team ? (
      <TeamCrest size={'sm'} crestUrl={side.team.crestUrl} />
    ) : (
      <span
        className={
          'size-6.5 shrink-0 rounded-full border border-border-strong border-dashed'
        }
      />
    )}
    <span
      className={
        side.team
          ? 'min-w-0 flex-1 truncate font-medium text-sm'
          : 'min-w-0 flex-1 truncate text-muted-foreground text-sm italic'
      }
    >
      {side.team?.name ?? side.label}
    </span>
  </div>
);
