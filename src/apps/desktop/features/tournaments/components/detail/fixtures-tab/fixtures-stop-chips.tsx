import { FilterChips } from '@/components';
import {
  type FixtureStop,
  getPlayedCountLabel,
} from '@/features/season/tournaments';

type FixturesStopChipsProps = {
  stops: FixtureStop[];
  activeKey: string;
  onChange: (key: string) => void;
};

export const FixturesStopChips = ({
  stops,
  activeKey,
  onChange,
}: FixturesStopChipsProps) => (
  <FilterChips
    ariaLabel={'Rodada ou fase'}
    wrap={true}
    value={activeKey}
    onChange={onChange}
    options={stops.map((stop) => ({
      value: stop.key,
      label: (
        <>
          {stop.chipLabel}
          <span className={'font-mono text-[10.5px] opacity-70'}>
            {getPlayedCountLabel(stop.matches)}
          </span>
        </>
      ),
    }))}
  />
);
