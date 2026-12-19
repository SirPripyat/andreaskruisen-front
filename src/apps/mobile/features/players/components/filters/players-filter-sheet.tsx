import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetFooter,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import {
  Button,
  SelectOptions,
  type SheetHandle,
  toSelectOptions,
} from '@/components/ui';
import { LeagueCell, useAllLeagues } from '@/features/admin/leagues';
import type {
  PlayersAdvancedFilters,
  PreferredFootFilter,
  SkillRatingField,
} from '@/features/admin/players';
import { useDebouncedValue } from '@/hooks';
import {
  cn,
  formatNumber,
  PREFERRED_FOOT_LABELS,
  pluralize,
  queryKeys,
  RATING_FILTER_MAX,
  RATING_FILTER_MIN,
} from '@/lib';
import {
  buildDraft,
  ClubSelect,
  type DraftFilters,
  type DraftStringField,
  listSeasonPlayers,
  NationalityMultiSelect,
  SKILL_FILTER_CATEGORIES,
  toAdvancedFilters,
} from '@/shared/features/players';
import { FilterField } from './filter-field';
import { PositionPills } from './position-pills';
import { formatRange, RangeSlider } from './range-slider';
import { SkillCategoryFilter } from './skill-category-filter';

const ALL_LEAGUES = 'all';

const AGE_MIN = 15;
const AGE_MAX = 45;

const OVERALL_TICKS = [RATING_FILTER_MIN, 65, 80, 90, RATING_FILTER_MAX];

const FOOT_OPTIONS: { value: PreferredFootFilter | ''; label: string }[] = [
  { value: '', label: 'Qualquer' },
  { value: 'LEFT', label: PREFERRED_FOOT_LABELS.LEFT },
  { value: 'RIGHT', label: PREFERRED_FOOT_LABELS.RIGHT },
];

type RangeValueProps = {
  range: string | null;
  unit?: string;
};

const RangeValue = ({ range, unit }: RangeValueProps) =>
  range ? (
    <span className={'font-display font-extrabold text-xl tabular-nums'}>
      {range}
      {unit && (
        <span
          className={'ml-1 font-medium font-sans text-muted-foreground text-xs'}
        >
          {unit}
        </span>
      )}
    </span>
  ) : (
    <span className={'font-medium text-muted-foreground text-sm'}>
      {'Qualquer'}
    </span>
  );

// Quantos jogadores o rascunho atual retornaria — alimenta o botão do rodapé.
const useDraftTotal = (name: string, draft: DraftFilters) => {
  const debouncedDraft = useDebouncedValue(draft, 350);
  const query = {
    name: name || undefined,
    page: 1,
    pageSize: 1,
    sortBy: 'overallRating' as const,
    sortOrder: 'desc' as const,
    ...toAdvancedFilters(debouncedDraft),
  };

  const { data } = useQuery({
    queryKey: queryKeys.seasonPlayers.list(query),
    queryFn: () => listSeasonPlayers(query),
    placeholderData: keepPreviousData,
  });

  return data?.total;
};

type PlayersFilterContentProps = {
  name: string;
  filters: PlayersAdvancedFilters;
  onApply: (values: PlayersAdvancedFilters) => void;
  onClear: () => void;
  onClose: () => void;
};

// Monta só com o sheet aberto, então o rascunho nasce dos filtros aplicados.
const PlayersFilterContent = ({
  name,
  filters,
  onApply,
  onClear,
  onClose,
}: PlayersFilterContentProps) => {
  const [draft, setDraft] = useState<DraftFilters>(() => buildDraft(filters));
  const { data: leagues } = useAllLeagues();
  const total = useDraftTotal(name, draft);

  const setField = (key: DraftStringField, value: string) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  const setRange = (
    minKey: DraftStringField,
    maxKey: DraftStringField,
    min: string,
    max: string,
  ) => setDraft((prev) => ({ ...prev, [minKey]: min, [maxKey]: max }));

  const setSkillRange = (field: SkillRatingField, min: string, max: string) =>
    setRange(`${field}Min`, `${field}Max`, min, max);

  const handleApply = () => {
    onApply(toAdvancedFilters(draft));
    onClose();
  };

  const handleClear = () => {
    onClear();
    onClose();
  };

  return (
    <>
      <BottomSheetHeader
        title={'Filtros'}
        action={
          <Button
            variant={'unstyled'}
            type={'button'}
            onClick={handleClear}
            className={
              'h-11 px-2 font-semibold text-[15px] text-accent active:opacity-70'
            }
          >
            {'Limpar'}
          </Button>
        }
      />

      <BottomSheetBody className={'flex flex-col gap-5.5 py-4'}>
        <FilterField label={'Liga'}>
          <SelectOptions
            value={draft.leagueId || ALL_LEAGUES}
            onValueChange={(value) =>
              setField('leagueId', value === ALL_LEAGUES ? '' : value)
            }
            options={toSelectOptions(
              { value: ALL_LEAGUES, label: 'Todas as ligas' },
              leagues,
              (league) => ({
                value: league.id,
                label: (
                  <LeagueCell logoUrl={league.logoUrl} name={league.name} />
                ),
              }),
            )}
            alignItemWithTrigger={false}
          />
        </FilterField>

        <div className={'grid grid-cols-2 gap-2.5'}>
          <FilterField label={'Clube'} className={'min-w-0'}>
            <ClubSelect
              value={draft.clubId}
              onValueChange={(clubId) => setField('clubId', clubId)}
            />
          </FilterField>

          <FilterField label={'Nacionalidade'} className={'min-w-0'}>
            <NationalityMultiSelect
              value={draft.nationalityIds}
              onValueChange={(ids) =>
                setDraft((prev) => ({ ...prev, nationalityIds: ids }))
              }
            />
          </FilterField>
        </div>

        <FilterField label={'Posições'}>
          <PositionPills
            value={draft.positions}
            onValueChange={(positions) =>
              setDraft((prev) => ({ ...prev, positions }))
            }
          />
        </FilterField>

        <FilterField label={'Pé preferido'}>
          <fieldset
            aria-label={'Pé preferido'}
            className={
              'm-0 grid min-w-0 grid-cols-3 rounded-xl border bg-card p-1'
            }
          >
            {FOOT_OPTIONS.map((option) => {
              const isActive = draft.preferredFoot === option.value;

              return (
                <Button
                  variant={'unstyled'}
                  key={option.label}
                  type={'button'}
                  aria-pressed={isActive}
                  onClick={() => setField('preferredFoot', option.value)}
                  className={cn(
                    'h-9.5 rounded-[0.625rem] font-semibold text-sm transition-colors',
                    isActive
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground',
                  )}
                >
                  {option.label}
                </Button>
              );
            })}
          </fieldset>
        </FilterField>

        <FilterField
          label={'Idade'}
          value={
            <RangeValue
              range={formatRange(draft.ageMin, draft.ageMax, AGE_MIN, AGE_MAX)}
              unit={'anos'}
            />
          }
        >
          <RangeSlider
            ariaLabel={'Idade'}
            min={AGE_MIN}
            max={AGE_MAX}
            minValue={draft.ageMin}
            maxValue={draft.ageMax}
            onChange={(min, max) => setRange('ageMin', 'ageMax', min, max)}
          />
        </FilterField>

        <FilterField
          label={'Overall'}
          value={
            <RangeValue
              range={formatRange(
                draft.overallMin,
                draft.overallMax,
                RATING_FILTER_MIN,
                RATING_FILTER_MAX,
              )}
            />
          }
        >
          <RangeSlider
            ariaLabel={'Overall'}
            min={RATING_FILTER_MIN}
            max={RATING_FILTER_MAX}
            minValue={draft.overallMin}
            maxValue={draft.overallMax}
            onChange={(min, max) =>
              setRange('overallMin', 'overallMax', min, max)
            }
            zones
            ticks={OVERALL_TICKS}
          />
        </FilterField>

        <FilterField label={'Atributos'}>
          <div
            className={
              'flex flex-col divide-y overflow-hidden rounded-2xl border bg-card'
            }
          >
            {SKILL_FILTER_CATEGORIES.map((category) => (
              <SkillCategoryFilter
                key={category.label}
                label={category.label}
                fields={category.fields}
                values={draft}
                onRangeChange={setSkillRange}
              />
            ))}
          </div>
        </FilterField>
      </BottomSheetBody>

      <BottomSheetFooter>
        <Button
          className={'h-12 flex-1 rounded-xl font-bold text-[15px]'}
          onClick={handleApply}
        >
          {total === undefined
            ? 'Aplicar filtros'
            : `Ver ${formatNumber(total)} ${pluralize(total, 'jogador', 'jogadores')}`}
        </Button>
      </BottomSheetFooter>
    </>
  );
};

type PlayersFilterSheetProps = {
  // Abre com `handle.open(null)` (ação do header).
  handle: SheetHandle;
  name: string;
  filters: PlayersAdvancedFilters;
  onApply: (values: PlayersAdvancedFilters) => void;
  onClear: () => void;
};

export const PlayersFilterSheet = ({
  handle,
  ...props
}: PlayersFilterSheetProps) => (
  <BottomSheet handle={handle} size={'tall'}>
    <PlayersFilterContent {...props} onClose={() => handle.close()} />
  </BottomSheet>
);
