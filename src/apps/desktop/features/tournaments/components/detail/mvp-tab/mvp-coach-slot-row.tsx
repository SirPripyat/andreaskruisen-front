import { UsersIcon } from 'lucide-react';
import { StatusBadge } from '@/components';

type MvpCoachSlotRowProps = {
  slot: number;
};

export const MvpCoachSlotRow = ({ slot }: MvpCoachSlotRowProps) => (
  <div
    className={
      'flex items-center gap-3.5 rounded-xl border border-border-strong border-dashed px-4 py-3.5'
    }
  >
    <span
      className={'w-6 font-display font-black text-muted-foreground text-xl'}
    >
      {slot}
    </span>
    <span
      className={
        'grid size-10 shrink-0 place-items-center rounded-full border border-border-strong border-dashed text-muted-foreground'
      }
    >
      <UsersIcon aria-hidden={true} className={'size-4.5'} />
    </span>
    <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
      <span className={'font-semibold'}>{'Vaga dos técnicos'}</span>
      <span className={'text-muted-foreground text-xs'}>
        {
          'O mais indicado entra; empate vai para o maior índice. Fecha quando todos indicarem.'
        }
      </span>
    </span>
    <StatusBadge tone={'info'}>{'Em aberto'}</StatusBadge>
  </div>
);
