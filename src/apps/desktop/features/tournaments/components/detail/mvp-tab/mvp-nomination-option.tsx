import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type { MvpCandidate } from '@/features/season/mvp-election';
import { cn } from '@/lib';

type MvpNominationOptionProps = {
  candidate: MvpCandidate;
  isSelected: boolean;
  blockLabel: string | null;
  onSelect: (candidate: MvpCandidate) => void;
};

export const MvpNominationOption = ({
  candidate,
  isSelected,
  blockLabel,
  onSelect,
}: MvpNominationOptionProps) => (
  <li>
    <Button
      variant={'unstyled'}
      type={'button'}
      aria-pressed={isSelected}
      disabled={!!blockLabel}
      onClick={() => onSelect(candidate)}
      className={cn(
        'flex min-h-14 w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors',
        isSelected
          ? 'border-accent bg-accent-surface/40'
          : 'hover:border-border-strong',
        blockLabel && 'opacity-55',
      )}
    >
      <span
        aria-hidden={true}
        className={cn(
          'size-4.5 shrink-0 rounded-full',
          isSelected
            ? 'border-[6px] border-accent'
            : 'border-2 border-border-strong',
        )}
      />
      <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
        <span className={'truncate font-semibold'}>
          {candidate.player.name}
        </span>
        <span
          className={'flex items-center gap-1.5 text-muted-foreground text-xs'}
        >
          <TeamCrest
            crestUrl={candidate.team.crestUrl}
            name={candidate.team.name}
            size={'xs'}
          />
          <span className={'truncate'}>
            {`${candidate.team.name} · ${candidate.player.position}`}
          </span>
        </span>
      </span>
      {blockLabel && (
        <span className={'whitespace-nowrap text-[11px] text-muted-foreground'}>
          {blockLabel}
        </span>
      )}
      <span
        className={'font-mono font-semibold text-[13px] text-muted-foreground'}
      >
        {candidate.indexScore}
      </span>
    </Button>
  </li>
);
