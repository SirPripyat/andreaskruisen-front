import { CalendarCheckIcon, XIcon } from 'lucide-react';
import {
  Button,
  SheetClose,
  SheetHeader,
  SheetTitle,
  Skeleton,
} from '@/components/ui';
import { formatDate } from '@/lib';

type MatchDrawerHeaderProps = {
  kicker: string;
  title: string;
  // Só na partida travada: data em que foi disputada.
  playedAt: string | null;
  isLoading: boolean;
};

export const MatchDrawerHeader = ({
  kicker,
  title,
  playedAt,
  isLoading,
}: MatchDrawerHeaderProps) => (
  <SheetHeader
    className={
      'flex-row items-end justify-between gap-6 border-b px-10 pt-8 pb-6'
    }
  >
    <div className={'flex flex-col gap-2.5'}>
      {isLoading ? (
        <Skeleton className={'h-3.25 w-35'} />
      ) : (
        <span
          className={
            'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
          }
        >
          {kicker}
        </span>
      )}
      <SheetTitle
        className={'font-black font-display text-5xl uppercase leading-[0.95]'}
      >
        {title}
      </SheetTitle>
    </div>
    <div className={'flex items-center gap-2.5'}>
      {playedAt && (
        <span
          className={
            'flex h-7 items-center gap-1.5 rounded-full bg-surface-raised px-2.5 font-semibold text-muted-foreground text-xs'
          }
        >
          <CalendarCheckIcon aria-hidden={'true'} className={'size-3.25'} />
          {`Disputada em ${formatDate(playedAt)}`}
        </span>
      )}
      <SheetClose
        render={
          <Button
            variant={'ghost'}
            size={'icon-lg'}
            aria-label={'Fechar'}
            className={'text-muted-foreground'}
          />
        }
      >
        <XIcon className={'size-5'} />
      </SheetClose>
    </div>
  </SheetHeader>
);
