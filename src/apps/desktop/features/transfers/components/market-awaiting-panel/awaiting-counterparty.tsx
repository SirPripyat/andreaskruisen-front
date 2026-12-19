import { TeamCrest } from '@/components';
import type { DirectedNegotiation } from '@/features/season/transfers';

type AwaitingCounterpartyProps = {
  counterparty: DirectedNegotiation['proposingSquad'];
};

export const AwaitingCounterparty = ({
  counterparty,
}: AwaitingCounterpartyProps) => (
  <div className={'flex items-center gap-3'}>
    <span
      className={
        'grid size-12 shrink-0 place-items-center rounded-xl bg-white/15'
      }
    >
      <TeamCrest crestUrl={counterparty.team.crestUrl} />
    </span>
    <div className={'flex min-w-0 flex-col'}>
      <span
        className={
          'truncate font-display font-extrabold text-[26px] uppercase leading-none'
        }
      >
        {counterparty.team.name}
      </span>
      <span className={'text-[13px] opacity-85'}>
        {`proposta de ${counterparty.user.name}`}
      </span>
    </div>
  </div>
);
