import { HourglassIcon } from 'lucide-react';
import { cn } from '@/lib';
import type { BracketSlotSide } from '../../types';
import { TeamChip } from '../team-chip';

type MatchCardProjectedSideProps = {
  side: BracketSlotSide;
};

const MatchCardProjectedSide = ({ side }: MatchCardProjectedSideProps) => {
  if (side.team)
    return (
      <TeamChip
        teamId={side.team.id}
        name={side.team.name}
        crestUrl={side.team.crestUrl}
        owner={side.team.owner}
      />
    );

  return (
    <div className={'flex min-w-0 items-center gap-1.5'}>
      <span
        className={
          'size-5 shrink-0 rounded-full border border-border-strong border-dashed'
        }
      />
      <span className={'truncate text-muted-foreground text-sm italic'}>
        {side.label}
      </span>
    </div>
  );
};

type MatchCardProjectedProps = {
  home: BracketSlotSide;
  away: BracketSlotSide;
  isFinal?: boolean;
  cardRef?: (el: HTMLDivElement | null) => void;
};

// Confronto de uma fase que o back ainda não gerou — mesmo formato do
// MatchCard, tracejado e sem placar/ações.
export const MatchCardProjected = ({
  home,
  away,
  isFinal,
  cardRef,
}: MatchCardProjectedProps) => (
  <div
    ref={cardRef}
    className={cn(
      'flex flex-col gap-1.5 rounded-xl border border-dashed bg-card/60 p-2.5',
      isFinal && 'border-t-4 border-t-value',
    )}
  >
    <MatchCardProjectedSide side={home} />
    <MatchCardProjectedSide side={away} />

    <div
      className={
        'flex h-8.5 items-center gap-1.5 border-t pt-1.5 text-[11px] text-muted-foreground'
      }
    >
      <HourglassIcon className={'size-3.5'} />
      {'Aguardando fase anterior'}
    </div>
  </div>
);
