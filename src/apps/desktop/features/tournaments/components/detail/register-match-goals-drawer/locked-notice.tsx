import { LockIcon } from 'lucide-react';

export const LockedNotice = () => (
  <div
    role={'status'}
    className={
      'flex items-start gap-3 rounded-[14px] border bg-background/50 px-4 py-3.5'
    }
  >
    <span
      className={
        'grid size-8 shrink-0 place-items-center rounded-[10px] bg-surface-raised text-muted-foreground'
      }
    >
      <LockIcon aria-hidden={'true'} className={'size-4'} />
    </span>
    <div className={'flex flex-col gap-0.75'}>
      <span className={'font-semibold text-sm'}>{'Placar travado'}</span>
      <span className={'text-[13px] text-muted-foreground leading-[1.45]'}>
        {
          'A fase seguinte já foi gerada a partir desta partida ou o torneio já foi encerrado, então o placar não pode mais ser editado.'
        }
      </span>
    </div>
  </div>
);
