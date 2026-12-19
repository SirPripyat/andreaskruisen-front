import { cn, pluralize } from '@/lib';
import { getPhaseBarText } from '../../../utils';
import { PhaseStatusIcon } from './phase-status-icon';

type PhaseStatusProps = {
  phaseName: string;
  decisive: boolean;
  allPlayed: boolean;
  remainingMatches: number;
};

export const PhaseStatus = ({
  phaseName,
  decisive,
  allPlayed,
  remainingMatches,
}: PhaseStatusProps) => (
  <span
    className={cn(
      'flex items-center gap-2 text-sm',
      allPlayed ? 'font-medium' : 'text-muted-foreground',
    )}
  >
    <PhaseStatusIcon decisive={decisive} allPlayed={allPlayed} />

    {getPhaseBarText({ phaseName, decisive, allPlayed })}

    {!allPlayed && remainingMatches > 0 && (
      <span className={'font-mono text-foreground'}>
        {`${remainingMatches} ${pluralize(remainingMatches, 'jogo restante', 'jogos restantes')}`}
      </span>
    )}
  </span>
);
