import { RecentFormChip, STANDING_RESULT_TO_FORM } from '@/components';
import { TableCell } from '@/components/ui';
import type { StandingWithOwner } from '@/features/season/tournaments';

type LastResultsCellProps = {
  standing: StandingWithOwner;
};

export const LastResultsCell = ({ standing }: LastResultsCellProps) => {
  if (standing.last5.length === 0) {
    return (
      <TableCell className="text-right text-muted-foreground">-</TableCell>
    );
  }

  return (
    <TableCell>
      <div className="flex justify-end gap-1">
        {standing.last5.map((result, resultIndex) => (
          <RecentFormChip
            // biome-ignore lint/suspicious/noArrayIndexKey: last5 is a fixed, fully-replaced list with no stable id
            key={resultIndex}
            result={STANDING_RESULT_TO_FORM[result]}
            variant={'dot'}
          />
        ))}
      </div>
    </TableCell>
  );
};
