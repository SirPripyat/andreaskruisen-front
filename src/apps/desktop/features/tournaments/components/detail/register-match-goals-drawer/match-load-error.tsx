import { CircleAlertIcon, RotateCwIcon } from 'lucide-react';
import { Button } from '@/components/ui';

type MatchLoadErrorProps = {
  onRetry: () => void;
};

export const MatchLoadError = ({ onRetry }: MatchLoadErrorProps) => (
  <div className={'flex min-h-0 flex-1 items-center justify-center px-10 py-7'}>
    <div
      role={'alert'}
      className={'flex w-110 flex-col items-center gap-5 text-center'}
    >
      <span
        className={
          'grid size-16 place-items-center rounded-full border border-accent/35 bg-accent/12 text-critical'
        }
      >
        <CircleAlertIcon aria-hidden={'true'} className={'size-6'} />
      </span>
      <div className={'flex flex-col gap-2'}>
        <h2
          className={
            'font-display font-extrabold text-[32px] uppercase leading-[0.95]'
          }
        >
          {'Não deu para carregar a partida'}
        </h2>
        <p className={'text-muted-foreground text-sm leading-[1.55]'}>
          {
            'Algo falhou ao buscar o placar e os elencos. Tente de novo. Se continuar, feche o painel e abra a partida outra vez.'
          }
        </p>
      </div>
      <Button type={'button'} variant={'outline'} onClick={onRetry}>
        <RotateCwIcon />
        {'Tentar novamente'}
      </Button>
    </div>
  </div>
);
