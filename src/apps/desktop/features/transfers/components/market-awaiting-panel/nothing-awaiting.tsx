import { InboxIcon } from 'lucide-react';
import { pluralize } from '@/lib';

type NothingAwaitingProps = {
  pendingSent: number;
};

export const NothingAwaiting = ({ pendingSent }: NothingAwaitingProps) => (
  <div
    className={
      'flex min-w-0 flex-[1_1_340px] flex-col justify-center gap-3 rounded-r-2xl border border-l-0 border-border-strong border-dashed p-8'
    }
  >
    <span
      className={
        'grid size-12 place-items-center rounded-xl bg-muted text-muted-foreground'
      }
    >
      <InboxIcon aria-hidden={true} className={'size-6'} />
    </span>
    <span
      className={
        'font-display font-extrabold text-[26px] uppercase leading-none'
      }
    >
      Tudo em dia
    </span>
    <span className={'text-[15px] text-muted-foreground leading-normal'}>
      {pendingSent > 0
        ? `Nenhuma proposta esperando sua resposta. ${pendingSent} ${pluralize(pendingSent, 'enviada aguarda', 'enviadas aguardam')} o outro técnico.`
        : 'Nenhuma proposta esperando sua resposta.'}
    </span>
  </div>
);
