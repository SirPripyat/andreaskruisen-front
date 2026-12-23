import type { PlayerCompareOption } from '@/shared/features/players';
import { OverallChip } from '../overall-chip';
import { PlayerAvatar } from '../player-avatar';

type ComparePlayerOptionProps = {
  option: PlayerCompareOption;
};

export const ComparePlayerOption = ({ option }: ComparePlayerOptionProps) => (
  <>
    <PlayerAvatar name={option.name} photoUrl={option.photoUrl} />
    <span className={'flex min-w-0 flex-1 flex-col'}>
      <span className={'truncate font-semibold text-sm'}>{option.name}</span>
      <span className={'truncate text-muted-foreground text-xs'}>
        {option.isCompared
          ? 'Já na comparação'
          : [option.position, option.teamName].filter(Boolean).join(' · ')}
      </span>
    </span>
    <OverallChip rating={option.overall} />
  </>
);
