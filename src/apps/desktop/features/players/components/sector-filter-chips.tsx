import { FilterChips } from '@/components';
import { cn, type PositionGroup } from '@/lib';
import {
  SECTOR_FILTER_OPTIONS,
  type SectorFilterValue,
} from '@/shared/features/players';

const SECTOR_DOT_CLASS: Record<PositionGroup, string> = {
  GOL: 'bg-warning',
  DEF: 'bg-info',
  MID: 'bg-success',
  ATT: 'bg-accent',
};

type SectorFilterChipsProps = {
  value: SectorFilterValue;
  onChange: (value: SectorFilterValue) => void;
};

export const SectorFilterChips = ({
  value,
  onChange,
}: SectorFilterChipsProps) => {
  const options = SECTOR_FILTER_OPTIONS.map((option) => ({
    value: option.value,
    label:
      option.value === 'all' ? (
        option.label
      ) : (
        <>
          <span
            aria-hidden={true}
            className={cn(
              'size-2 rounded-full',
              value === option.value
                ? 'bg-background'
                : SECTOR_DOT_CLASS[option.value],
            )}
          />
          {option.label}
        </>
      ),
  }));

  return (
    <FilterChips
      size={'lg'}
      wrap={true}
      ariaLabel={'Filtrar jogadores por setor'}
      value={value}
      onChange={onChange}
      options={options}
    />
  );
};
