import { formatTime } from '@/lib';

type AwaitingProposalHeaderProps = {
  total: number;
  receivedAt: string;
};

export const AwaitingProposalHeader = ({
  total,
  receivedAt,
}: AwaitingProposalHeaderProps) => (
  <div className={'flex items-start justify-between gap-3'}>
    <div className={'flex flex-col gap-1'}>
      <span
        className={
          'font-mono font-semibold text-[11px] uppercase tracking-[0.12em]'
        }
      >
        {'Aguardando você'}
      </span>
      <span className={'text-[13px] opacity-85'}>
        {`Proposta 1 de ${total} · recebida às ${formatTime(receivedAt)}`}
      </span>
    </div>
    <span
      className={
        'shrink-0 rounded-full bg-black/20 px-2 py-0.5 font-mono font-semibold text-[11px]'
      }
    >
      {'expira com a janela'}
    </span>
  </div>
);
