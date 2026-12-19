import { cn } from '@/lib';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui';

export type RecentFormResult = 'V' | 'E' | 'D';

// chip: quadrado com a letra · dot: bolinha sem letra, para listas apertadas
export type RecentFormChipVariant = 'chip' | 'dot';

type RecentFormMatch = {
  opponentName: string;
  goalsFor: number;
  goalsAgainst: number;
};

const RESULT_META: Record<
  RecentFormResult,
  { word: string; bgClassName: string }
> = {
  V: { word: 'Vitória', bgClassName: 'bg-success' },
  E: { word: 'Empate', bgClassName: 'bg-warning' },
  D: { word: 'Derrota', bgClassName: 'bg-critical' },
};

const VARIANT_CLASSES: Record<RecentFormChipVariant, string> = {
  chip: 'flex size-7 shrink-0 items-center justify-center rounded-md font-semibold text-background text-xs',
  dot: 'size-2 shrink-0 rounded-full',
};

export const STANDING_RESULT_TO_FORM: Record<
  'W' | 'D' | 'L',
  RecentFormResult
> = {
  W: 'V',
  D: 'E',
  L: 'D',
};

type RecentFormChipProps = {
  result: RecentFormResult;
  match?: RecentFormMatch;
  variant?: RecentFormChipVariant;
};

export const RecentFormChip = ({
  result,
  match,
  variant = 'chip',
}: RecentFormChipProps) => {
  const meta = RESULT_META[result];

  const chip = (
    <span className={cn(VARIANT_CLASSES[variant], meta.bgClassName)}>
      {variant === 'chip' && result}
    </span>
  );

  if (!match) return chip;

  return (
    <Tooltip>
      <TooltipTrigger render={chip} />
      <TooltipContent>
        {`${meta.word} vs ${match.opponentName} ${match.goalsFor}-${match.goalsAgainst}`}
      </TooltipContent>
    </Tooltip>
  );
};
