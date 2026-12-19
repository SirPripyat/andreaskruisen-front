import { ArrowLeftRightIcon, PlusIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui';

// Dono (participante) de um time do elenco — "CPU" quando ninguém joga com
// ele. Um participante só pode ter um time, por isso usedOwnerIds.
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
