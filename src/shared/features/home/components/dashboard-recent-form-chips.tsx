import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui';
import { cn } from '@/lib';
import type { DashboardRecentMatch } from '../types';

type DashboardRecentFormChipsProps = {
  matches: DashboardRecentMatch[];
  label?: string;
  labelClassName?: string;
};

const RESULT_META: Record<
  DashboardRecentMatch['result'],
  { word: string; chipClassName: string }
> = {
  V: { word: 'Vitória', chipClassName: 'bg-success text-white' },
  E: { word: 'Empate', chipClassName: 'bg-warning text-white' },
  D: { word: 'Derrota', chipClassName: 'bg-critical text-white' },
};

// O backend já manda as últimas partidas cortadas e em ordem cronológica
// (mais antiga primeiro), sem id — por isso a key usa o índice.
export const DashboardRecentFormChips = ({
  matches,
  label = 'Forma',
  labelClassName,
}: DashboardRecentFormChipsProps) => {
  if (matches.length === 0) return null;

  return (
    <div className={'flex items-center gap-1.5'}>
      <span
        className={cn('mr-1 text-muted-foreground text-xs', labelClassName)}
      >
        {label}
      </span>
      {matches.map((match, index) => {
        const meta = RESULT_META[match.result];

        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: lastMatches é uma lista fixa, sem id, sempre substituída por completo
          <Tooltip key={index}>
            <TooltipTrigger
              render={
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-md font-semibold text-xs ${meta.chipClassName}`}
                >
                  {match.result}
                </span>
              }
            />
            <TooltipContent>
              {`${meta.word} vs ${match.opponentName} ${match.goalsFor}-${match.goalsAgainst}`}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
};
