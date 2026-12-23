import { PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';
import { COMPARE_SLOT_STYLES } from '@/shared/features/players';

type CompareEmptySlotProps = {
  index: number;
  onPress: () => void;
};

export const CompareEmptySlot = ({ index, onPress }: CompareEmptySlotProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    onClick={onPress}
    className={
      'flex min-w-0 flex-col items-center gap-1.5 rounded-2xl px-1 py-2.5 active:bg-muted'
    }
  >
    <span
      className={cn(
        'grid size-14 place-items-center rounded-2xl border-[1.5px] border-dashed text-muted-foreground',
        index === 0 ? 'border-accent' : 'border-border-strong',
      )}
    >
      <PlusIcon aria-hidden={true} className={'size-5'} />
    </span>
    <span
      className={
        'font-display font-extrabold text-[17px] text-muted-foreground uppercase leading-none'
      }
    >
      {'Adicionar'}
    </span>
    <span
      className={
        'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.08em]'
      }
    >
      {`Jogador ${COMPARE_SLOT_STYLES[index].letter}`}
    </span>
  </Button>
);
