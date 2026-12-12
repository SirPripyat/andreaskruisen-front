import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui';
import type { SkillRatingField } from '@/features/admin/players';
import { cn, RATING_FILTER_MAX, RATING_FILTER_MIN } from '@/lib';
import type { SkillDraftFields } from '@/shared/features/players';
import { formatRange, isRangeActive, RangeSlider } from './range-slider';

type SkillCategoryFilterProps = {
  label: string;
  fields: { key: SkillRatingField; label: string }[];
  values: SkillDraftFields;
  onRangeChange: (field: SkillRatingField, min: string, max: string) => void;
};

export const SkillCategoryFilter = ({
  label,
  fields,
  values,
  onRangeChange,
}: SkillCategoryFilterProps) => {
  const [open, setOpen] = useState(false);

  const activeCount = fields.filter((field) =>
    isRangeActive(values[`${field.key}Min`], values[`${field.key}Max`]),
  ).length;

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className={cn(open && 'bg-accent/[0.04]')}
    >
      <CollapsibleTrigger
        className={
          'flex min-h-12 w-full items-center gap-2.5 px-3.5 text-left active:bg-muted'
        }
      >
        <span
          className={cn(
            'flex-1 text-[15px]',
            open || activeCount > 0 ? 'font-semibold' : 'font-medium',
          )}
        >
          {label}
        </span>
        {activeCount > 0 && (
          <span
            className={
              'grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 font-mono font-semibold text-[11px] text-accent-foreground'
            }
          >
            {activeCount}
          </span>
        )}
        <ChevronDownIcon
          className={cn(
            'size-4.5 shrink-0 text-muted-foreground transition-transform',
            open && 'rotate-180',
          )}
        />
      </CollapsibleTrigger>

      <CollapsibleContent>
        <div className={'flex flex-col gap-3.5 px-3.5 pt-0.5 pb-4'}>
          {fields.map((field) => {
            const minValue = values[`${field.key}Min`];
            const maxValue = values[`${field.key}Max`];
            const range = formatRange(
              minValue,
              maxValue,
              RATING_FILTER_MIN,
              RATING_FILTER_MAX,
            );

            return (
              <div key={field.key} className={'flex flex-col gap-1'}>
                <div className={'flex items-center justify-between gap-2'}>
                  <span
                    className={cn(
                      'text-sm',
                      range ? 'font-semibold' : 'text-muted-foreground',
                    )}
                  >
                    {field.label}
                  </span>
                  {range ? (
                    <span
                      className={
                        'font-display font-extrabold text-lg tabular-nums leading-none'
                      }
                    >
                      {range}
                    </span>
                  ) : (
                    <span className={'text-[13px] text-muted-foreground'}>
                      {'Qualquer'}
                    </span>
                  )}
                </div>
                <RangeSlider
                  ariaLabel={field.label}
                  min={RATING_FILTER_MIN}
                  max={RATING_FILTER_MAX}
                  minValue={minValue}
                  maxValue={maxValue}
                  onChange={(min, max) => onRangeChange(field.key, min, max)}
                  zones
                />
              </div>
            );
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
