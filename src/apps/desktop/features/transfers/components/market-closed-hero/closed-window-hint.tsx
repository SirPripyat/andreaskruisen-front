import { KICKER_CLASS } from '../../constants';

export const ClosedWindowHint = () => (
  <div
    className={
      'flex min-w-0 flex-[1_1_340px] flex-col justify-center gap-3 rounded-r-2xl border-[1.5px] border-border-strong border-l-0 border-dashed p-8'
    }
  >
    <span className={KICKER_CLASS}>{'Quando a janela abrir'}</span>
    <span className={'text-[15px] leading-normal'}>
      {
        'Você poderá propor trocas a outros técnicos e comprar ou vender jogadores direto com a CPU.'
      }
    </span>
    <span className={'text-[13px] text-muted-foreground'}>
      {'Só o admin da temporada abre e fecha janelas.'}
    </span>
  </div>
);
