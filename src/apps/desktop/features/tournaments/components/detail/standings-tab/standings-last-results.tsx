import { RecentFormChip, STANDING_RESULT_TO_FORM } from '@/components';
import type { StandingWithOwner } from '@/features/season/tournaments';

type StandingsLastResultsProps = {
  results: StandingWithOwner['last5'];
};

export const StandingsLastResults = ({
  results,
}: StandingsLastResultsProps) => (
  <span className={'inline-flex gap-1'}>
    {results.map((result, index) => (
      <RecentFormChip
        // biome-ignore lint/suspicious/noArrayIndexKey: last5 is a fixed, fully-replaced list with no stable id
        key={index}
        result={STANDING_RESULT_TO_FORM[result]}
        variant={'dot'}
      />
    ))}
  </span>
);
