import { TeamCrest } from '@/components';
import type { ConfrontoTeam } from '@/features/season/tournaments';
import { cn } from '@/lib';

export type TeamSideProps = {
  team: ConfrontoTeam;
  isMine: boolean;
  isLoser: boolean;
  align: 'left' | 'right';
};

export const TeamSide = ({ team, isMine, isLoser, align }: TeamSideProps) => {
  const isRight = align === 'right';

  return (
    <span
      className={cn(
        'flex min-w-0 flex-1 items-center gap-2.5',
        isRight && 'flex-row-reverse text-right',
        isLoser && 'opacity-40',
      )}
    >
      <TeamCrest
        size={'lg'}
        crestUrl={team.crestUrl}
        name={team.name}
        className={'p-1.5'}
      />
      <span className={cn('flex min-w-0 flex-col', isRight && 'items-end')}>
        <span className={'max-w-full truncate font-semibold text-[13px]'}>
          {team.name}
        </span>
        {(isMine || team.owner) && (
          <span
            className={cn(
              'max-w-full truncate text-[11px]',
              isMine ? 'font-semibold text-accent' : 'text-muted-foreground',
            )}
          >
            {isMine ? 'Você' : team.owner?.name}
          </span>
        )}
      </span>
    </span>
  );
};
