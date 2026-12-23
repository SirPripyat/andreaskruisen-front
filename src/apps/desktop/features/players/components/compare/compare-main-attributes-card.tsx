import type { CompareCategory } from '@/features/season/players';
import { cn } from '@/lib';
import {
  COMPARE_SLOT_STYLES,
  CompareSlotMarker,
} from '@/shared/features/players';
import { CARD_TITLE_CLASS, KICKER_CLASS } from '../../utils';

type CompareMainAttributesCardProps = {
  categories: CompareCategory[];
};

// Média de cada grupo por jogador; a barra do melhor fica cheia.
export const CompareMainAttributesCard = ({
  categories,
}: CompareMainAttributesCardProps) => (
  <div className={'flex flex-col gap-3.5 rounded-2xl border bg-card p-5'}>
    <h2 className={CARD_TITLE_CLASS}>{'Atributos principais'}</h2>
    <div className={'grid grid-cols-2 gap-x-7 gap-y-4.5'}>
      {categories.map((category) => (
        <div key={category.key} className={'flex flex-col gap-1.5'}>
          <span className={KICKER_CLASS}>{category.label}</span>
          {category.averages.map(({ value, isBest }, index) => (
            <div
              key={COMPARE_SLOT_STYLES[index].letter}
              className={'flex items-center gap-2.5'}
            >
              <CompareSlotMarker index={index} size={'xs'} />
              <span
                className={'h-2 flex-1 overflow-hidden rounded-full bg-muted'}
              >
                <span
                  className={cn(
                    'block h-full rounded-full',
                    COMPARE_SLOT_STYLES[index].fillClass,
                    !isBest && 'opacity-40',
                  )}
                  style={{ width: `${value ?? 0}%` }}
                />
              </span>
              <span
                className={cn(
                  'w-7 text-right font-mono text-[13px] tabular-nums',
                  isBest
                    ? 'font-bold text-foreground'
                    : 'text-muted-foreground',
                )}
              >
                {value ?? '—'}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);
