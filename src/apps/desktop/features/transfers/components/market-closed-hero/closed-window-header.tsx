import { LockIcon } from 'lucide-react';
import { KICKER_CLASS } from '../../constants';

export const ClosedWindowHeader = () => (
  <div className={'flex items-center gap-4'}>
    <span
      className={
        'grid size-16 shrink-0 place-items-center rounded-2xl bg-critical-surface text-critical'
      }
    >
      <LockIcon aria-hidden={true} className={'size-7'} strokeWidth={1.75} />
    </span>
    <div className={'flex min-w-0 flex-col gap-1'}>
      <span className={KICKER_CLASS}>{'Janela de transferências'}</span>
      <span
        className={
          'font-display font-extrabold text-[34px] text-critical uppercase leading-none'
        }
      >
        {'Janela fechada'}
      </span>
      <span className={'text-[13px] text-muted-foreground'}>
        {'Trocas bloqueadas até o admin abrir uma janela'}
      </span>
    </div>
  </div>
);
