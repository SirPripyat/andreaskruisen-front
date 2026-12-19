import type { PlayerRating } from '@/features/admin/players';
import { PlayerAttributesRadar } from '@/features/season/players';
import {
  EMPTY_CLASS,
  getAttributeCategories,
  getCategoryAverage,
  getRadarValues,
  KICKER_CLASS,
} from '../../../utils';
import { AttributeCategoryCard } from './attribute-category-card';
import { PlayerRolesCard } from './player-roles-card';

type PlayerAttributesTabProps = {
  rating: PlayerRating | null;
  isGoalkeeper: boolean;
};

export const PlayerAttributesTab = ({
  rating,
  isGoalkeeper,
}: PlayerAttributesTabProps) => {
  if (!rating)
    return (
      <p className={EMPTY_CLASS}>{'Este jogador ainda não tem avaliação.'}</p>
    );

  return (
    <div className={'flex flex-wrap items-start gap-6'}>
      <div className={'flex w-full max-w-90 flex-[1_1_320px] flex-col gap-4'}>
        {!isGoalkeeper && (
          <div className={'flex flex-col gap-3 rounded-2xl border p-5'}>
            <span className={KICKER_CLASS}>{'Visão geral'}</span>
            <div className={'flex justify-center'}>
              <PlayerAttributesRadar {...getRadarValues(rating)} />
            </div>
          </div>
        )}
        <PlayerRolesCard roles={rating.roles} />
      </div>

      <div
        className={
          'grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4'
        }
      >
        {getAttributeCategories(isGoalkeeper).map((category) => (
          <AttributeCategoryCard
            key={category.key}
            label={category.label}
            average={getCategoryAverage(rating, category)}
            attributes={category.attributes.map(({ key, label }) => ({
              key,
              label,
              value: rating[key],
            }))}
          />
        ))}
      </div>
    </div>
  );
};
