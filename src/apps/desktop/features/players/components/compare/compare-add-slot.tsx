import { Button } from '@/components/ui';
import { CompareSlotMarker } from '@/shared/features/players';
import { KICKER_CLASS } from '../../utils';
import { ComparePlayerSearch } from './compare-player-search';

type CompareAddSlotProps = {
  index: number;
  reference: { id: string; name: string } | null;
  comparedIds: string[];
  onSelect: (playerId: string) => void;
  // Trocando um jogador: mostra "Cancelar" no lugar de "Opcional".
  onCancel?: () => void;
};

export const CompareAddSlot = ({
  index,
  reference,
  comparedIds,
  onSelect,
  onCancel,
}: CompareAddSlotProps) => {
  const inputId = `compare-search-${index}`;

  return (
    <div
      className={
        'flex min-w-0 flex-col gap-4.5 rounded-2xl border-[1.5px] border-border-strong border-dashed p-5'
      }
    >
      <div className={'flex h-10 items-center justify-between'}>
        <CompareSlotMarker index={index} className={'opacity-50'} />
        {onCancel ? (
          <Button variant={'ghost'} type={'button'} onClick={onCancel}>
            {'Cancelar'}
          </Button>
        ) : (
          index > 1 && <span className={KICKER_CLASS}>{'Opcional'}</span>
        )}
      </div>

      <div className={'flex flex-col gap-2'}>
        <label
          htmlFor={inputId}
          className={
            'font-black font-display text-[28px] uppercase leading-none'
          }
        >
          {onCancel ? 'Trocar jogador' : 'Adicionar jogador'}
        </label>
        <ComparePlayerSearch
          id={inputId}
          reference={reference}
          comparedIds={comparedIds}
          onSelect={onSelect}
          autoFocus={!!onCancel}
        />
      </div>
    </div>
  );
};
