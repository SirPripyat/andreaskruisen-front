import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import {
  MVP_RANK_LABELS,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';
import { MvpPlayerAvatar } from '@/shared/features/mvp-election';

type MvpVotingRowProps = {
  candidate: MvpCandidate;
  rank: number;
  isOwn: boolean;
  isLocked: boolean;
  onToggle: (candidate: MvpCandidate) => void;
};

export const MvpVotingRow = ({
  candidate,
  rank,
  isOwn,
  isLocked,
  onToggle,
}: MvpVotingRowProps) => {
  const isSelected = rank > -1;

  return (
    <li>
      <Button
        variant={'unstyled'}
        type={'button'}
        aria-pressed={isSelected}
        aria-label={`${candidate.player.name}${isSelected ? `, ${MVP_RANK_LABELS[rank]} lugar` : ''}`}
        disabled={isOwn || isLocked}
        onClick={() => onToggle(candidate)}
        className={cn(
          'flex min-h-17 w-full items-center gap-3 rounded-xl border bg-surface px-3 py-2.5 text-left',
          isSelected && 'border-accent bg-accent-surface/30',
          isOwn && 'opacity-50',
        )}
      >
        <MvpPlayerAvatar player={candidate.player} />
        <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span className={'truncate font-semibold'}>
            {candidate.player.name}
          </span>
          <span
            className={
              'flex items-center gap-1.5 whitespace-nowrap text-muted-foreground text-xs'
            }
          >
            <TeamCrest
              crestUrl={candidate.team.crestUrl}
              name={candidate.team.name}
              size={'xs'}
            />
            {`${candidate.player.position} · ${candidate.goals}G ${candidate.assists}A · `}
            <span className={'text-value'}>
              {`Índice ${candidate.indexScore}`}
            </span>
          </span>
          {candidate.nomineeSource === 'COACHES' && (
            <span
              className={
                'w-fit rounded-full bg-info-surface px-2 py-px font-semibold text-[11px] text-info'
              }
            >
              {'Indicado pelos técnicos'}
            </span>
          )}
        </span>
        {isSelected && (
          <span
            className={
              'grid h-7.5 min-w-9 place-items-center rounded-full bg-accent px-2 font-display font-black text-accent-foreground'
            }
          >
            {MVP_RANK_LABELS[rank]}
          </span>
        )}
        {isOwn && (
          <span
            className={
              'whitespace-nowrap rounded-full border border-border-strong px-2 py-0.5 text-[11px] text-muted-foreground'
            }
          >
            {'Seu elenco'}
          </span>
        )}
        {!isSelected && !isOwn && (
          <span
            aria-hidden={true}
            className={
              'size-7.5 shrink-0 rounded-full border border-border-strong border-dashed'
            }
          />
        )}
      </Button>
    </li>
  );
};
