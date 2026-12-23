import { CheckIcon, PlusIcon } from 'lucide-react';
import { PlayerPhoto } from '@/apps/mobile/components';
import { Button } from '@/components/ui';
import type { PlayerCompareOption } from '@/shared/features/players';

type ComparePickerOptionProps = {
  option: PlayerCompareOption;
  onSelect: () => void;
};

export const ComparePickerOption = ({
  option,
  onSelect,
}: ComparePickerOptionProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    disabled={option.isCompared}
    onClick={onSelect}
    className={
      'flex h-16 w-full items-center gap-3 px-4 text-left active:bg-muted disabled:opacity-50'
    }
  >
    <PlayerPhoto
      name={option.name}
      photoUrl={option.photoUrl}
      overall={option.overall}
      size={'sm'}
    />
    <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
      <span className={'truncate font-semibold text-[15px]'}>
        {option.name}
      </span>
      <span className={'truncate text-muted-foreground text-xs'}>
        {option.isCompared
          ? 'Já na comparação'
          : [option.position, option.teamName].filter(Boolean).join(' · ')}
      </span>
    </span>
    {option.isCompared ? (
      <CheckIcon aria-hidden={true} className={'size-5 text-info'} />
    ) : (
      <span
        aria-hidden={true}
        className={'grid size-9 place-items-center rounded-full border'}
      >
        <PlusIcon className={'size-4'} />
      </span>
    )}
  </Button>
);
