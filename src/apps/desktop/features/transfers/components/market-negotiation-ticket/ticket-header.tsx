import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { TeamCrest } from '@/components';
import type { DirectedNegotiation } from '@/features/season/transfers';
import { formatDateTime } from '@/lib';

type TicketHeaderProps = {
  counterparty: DirectedNegotiation['proposingSquad'];
  isReceived: boolean;
  createdAt: string;
};

export const TicketHeader = ({
  counterparty,
  isReceived,
  createdAt,
}: TicketHeaderProps) => (
  <Link
    to={`/teams/${counterparty.team.id}`}
    className={'flex items-center gap-3 px-4 pt-4 pb-3 hover:bg-muted/40'}
  >
    <span
      className={'grid size-11 shrink-0 place-items-center rounded-xl bg-muted'}
    >
      <TeamCrest crestUrl={counterparty.team.crestUrl} />
    </span>
    <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
      <span className={'truncate font-semibold text-base'}>
        {counterparty.team.name}
      </span>
      <span className={'truncate font-mono text-muted-foreground text-xs'}>
        {`${isReceived ? 'de' : 'para'} ${counterparty.user.name} · ${formatDateTime(createdAt)}`}
      </span>
    </span>
    <ChevronRightIcon
      aria-hidden={true}
      className={'size-4 shrink-0 text-muted-foreground'}
    />
  </Link>
);
