import { ArrowDownUpIcon, ChevronDownIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui';
import type { ClubSortField } from '@/features/season/clubs';
import type { SortOrder } from '@/lib';

type SortOption = {
  value: string;
  label: string;
  sortBy: ClubSortField;
  sortOrder: SortOrder;
};

const SORT_OPTIONS: SortOption[] = [
  {
    value: 'averageOverallRating-desc',
    label: 'Overall',
    sortBy: 'averageOverallRating',
    sortOrder: 'desc',
  },
  {
    value: 'averageAttackRating-desc',
    label: 'Ataque',
    sortBy: 'averageAttackRating',
    sortOrder: 'desc',
  },
  {
    value: 'averageMidfieldRating-desc',
    label: 'Meio',
    sortBy: 'averageMidfieldRating',
    sortOrder: 'desc',
  },
  {
    value: 'averageDefenseRating-desc',
    label: 'Defesa',
    sortBy: 'averageDefenseRating',
    sortOrder: 'desc',
  },
  { value: 'name-asc', label: 'Nome A–Z', sortBy: 'name', sortOrder: 'asc' },
];

const SORT_FIELD_LABELS: Record<ClubSortField, string> = {
  averageOverallRating: 'Overall',
  averageAttackRating: 'Ataque',
  averageMidfieldRating: 'Meio',
  averageDefenseRating: 'Defesa',
  name: 'Nome',
};

type ClubsSortMenuProps = {
  sortBy: ClubSortField;
  sortOrder: SortOrder;
  onChange: (next: { sortBy: ClubSortField; sortOrder: SortOrder }) => void;
};

export const ClubsSortMenu = ({
  sortBy,
  sortOrder,
  onChange,
}: ClubsSortMenuProps) => {
  const handleValueChange = (value: string) => {
    const option = SORT_OPTIONS.find((item) => item.value === value);
    if (option)
      onChange({ sortBy: option.sortBy, sortOrder: option.sortOrder });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={
          'inline-flex h-10 items-center gap-2 rounded-full border bg-card px-3.5 font-semibold text-sm transition-colors hover:bg-muted/40'
        }
      >
        <ArrowDownUpIcon className={'size-4 text-muted-foreground'} />
        <span className={'font-medium text-muted-foreground'}>
          {'Ordenar:'}
        </span>
        {SORT_FIELD_LABELS[sortBy]}
        <ChevronDownIcon className={'size-3.5 text-muted-foreground'} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={'end'} className={'w-44'}>
        <DropdownMenuRadioGroup
          value={`${sortBy}-${sortOrder}`}
          onValueChange={handleValueChange}
        >
          {SORT_OPTIONS.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
