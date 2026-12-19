import { DicesIcon } from 'lucide-react';
import { Button } from '@/components';
import { pluralize } from '@/lib';

type BulkSimulatePillProps = {
  count: number;
  onClear: () => void;
  onSimulate: () => void;
};

export const BulkSimulatePill = ({
  count,
  onClear,
  onSimulate,
}: BulkSimulatePillProps) => {
  if (count === 0) return null;

  return (
    <section
      aria-label={'Seleção em lote'}
      className={
        'sticky bottom-4 z-20 flex items-center gap-4 self-center rounded-full border border-border-strong bg-muted py-2 pr-2 pl-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)]'
      }
    >
      <span className={'text-sm'}>
        <span className={'font-mono font-semibold'}>{count}</span>
        {pluralize(count, ' partida selecionada', ' partidas selecionadas')}
      </span>

      <Button onClick={onClear} variant={'ghost'}>
        Limpar
      </Button>

      <Button onClick={onSimulate}>
        <DicesIcon className={'size-4'} />
        Simular ({count})
      </Button>
    </section>
  );
};
