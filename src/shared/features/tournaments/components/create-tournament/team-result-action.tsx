import { ArrowLeftRightIcon, PlusIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui';

export type TeamResultActionProps = {
  isSelected: boolean;
  isDisabled: boolean;
  isSwap: boolean;
  onClick: () => void;
};

export const TeamResultAction = ({
  isSelected,
  isDisabled,
  isSwap,
  onClick,
}: TeamResultActionProps) => {
  if (isSelected)
    return (
      <Button
        type={'button'}
        variant={'secondary'}
        size={'sm'}
        disabled={isDisabled}
        onClick={onClick}
        className={'text-destructive'}
      >
        <XIcon />
        {'Remover'}
      </Button>
    );

  return (
    <Button
      type={'button'}
      variant={'outline'}
      size={'sm'}
      disabled={isDisabled}
      onClick={onClick}
    >
      {isSwap ? <ArrowLeftRightIcon /> : <PlusIcon />}
      {isSwap ? 'Trocar' : 'Selecionar'}
    </Button>
  );
};
