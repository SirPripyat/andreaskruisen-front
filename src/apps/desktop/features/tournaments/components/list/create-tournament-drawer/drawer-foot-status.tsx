import { cn } from '@/lib';

type DrawerFootStatusProps = {
  tone: 'ok' | 'warn';
  text: string;
};

export const DrawerFootStatus = ({ tone, text }: DrawerFootStatusProps) => (
  <span
    className={'flex min-w-0 items-center gap-2 text-muted-foreground text-sm'}
  >
    <span
      aria-hidden={'true'}
      className={cn(
        'size-2 shrink-0 rounded-full',
        tone === 'ok' ? 'bg-success' : 'bg-warning',
      )}
    />
    <span className={'truncate'}>{text}</span>
  </span>
);
