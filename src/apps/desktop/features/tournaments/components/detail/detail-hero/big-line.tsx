import { cn } from '@/lib';

type BigLineProps = {
  label: string;
  value: string;
  className?: string;
};

export const BigLine = ({ label, value, className }: BigLineProps) => (
  <div className={'flex flex-col gap-1'}>
    <span className={'text-[13px] text-muted-foreground'}>{label}</span>
    <span
      className={cn(
        'font-black font-display text-[64px] uppercase leading-[0.9]',
        className,
      )}
    >
      {value}
    </span>
  </div>
);
