import {
  cn,
  getOverallRatingClassName,
  getOverallRatingTextClassName,
} from '@/lib';
import { RatingBar } from '../rating-bar';

type AttributeCategoryCardProps = {
  label: string;
  average: number;
  attributes: { key: string; label: string; value: number }[];
};

export const AttributeCategoryCard = ({
  label,
  average,
  attributes,
}: AttributeCategoryCardProps) => (
  <div className={'flex flex-col gap-4 rounded-2xl border p-5'}>
    <div className={'flex items-center justify-between gap-3 border-b pb-3.5'}>
      <h3
        className={
          'font-display font-extrabold text-[22px] uppercase leading-none'
        }
      >
        {label}
      </h3>
      <span
        className={cn(
          'grid h-8.5 min-w-11 place-items-center rounded-[10px] px-1.5 font-display font-extrabold text-[22px] tabular-nums leading-none',
          getOverallRatingClassName(average),
        )}
      >
        {average}
      </span>
    </div>

    <div className={'flex flex-col gap-2.5'}>
      {attributes.map((attribute) => (
        <div key={attribute.key} className={'flex flex-col gap-1.5'}>
          <span className={'flex items-baseline justify-between gap-2'}>
            <span className={'truncate text-[13px] text-muted-foreground'}>
              {attribute.label}
            </span>
            <span
              className={cn(
                'font-display font-extrabold text-[17px] tabular-nums leading-none',
                getOverallRatingTextClassName(attribute.value),
              )}
            >
              {attribute.value}
            </span>
          </span>
          <RatingBar value={attribute.value} className={'h-1'} />
        </div>
      ))}
    </div>
  </div>
);
