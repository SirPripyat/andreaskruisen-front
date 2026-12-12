import { cn } from '@/lib';

type TeamCrestProps = {
  crestUrl?: string | null;
  className?: string;
};

export const TeamCrest = ({ crestUrl, className }: TeamCrestProps) => (
  <span className={cn('grid size-7 shrink-0 place-items-center', className)}>
    {crestUrl && (
      <img
        src={crestUrl}
        alt={''}
        className={'size-full object-contain'}
        onError={(event) => {
          event.currentTarget.style.visibility = 'hidden';
        }}
      />
    )}
  </span>
);
