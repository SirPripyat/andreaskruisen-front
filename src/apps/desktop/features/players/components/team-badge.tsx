import { TeamCrest } from '@/components';
import { cn } from '@/lib';

type TeamBadgeProps = {
  name: string;
  crestUrl?: string | null;
  isMine?: boolean;
  className?: string;
};

export const MY_SQUAD_PILL_CLASS =
  'inline-flex h-5.5 shrink-0 items-center whitespace-nowrap rounded-full bg-accent-surface px-2 font-semibold text-[11px] text-accent';

export const TeamBadge = ({
  name,
  crestUrl,
  isMine = false,
  className,
}: TeamBadgeProps) => (
  <span className={cn('flex min-w-0 items-center gap-2.5', className)}>
    <TeamCrest size={'sm'} crestUrl={crestUrl} />
    <span className={'min-w-0 truncate font-semibold text-[13px]'}>{name}</span>
    {isMine && <span className={MY_SQUAD_PILL_CLASS}>{'Seu elenco'}</span>}
  </span>
);
