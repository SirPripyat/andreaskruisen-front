import { cn } from '@/lib';

type HeroStatProps = {
  label: string;
  value: string;
  className?: string;
};

// Número com o rótulo embaixo; dt vem depois no DOM pela leitura correta.
export const HeroStat = ({ label, value, className }: HeroStatProps) => (
  <div className={'flex flex-col-reverse gap-0.5'}>
    <dt className={'text-muted-foreground text-xs'}>{label}</dt>
    <dd className={cn('font-bold text-[26px] leading-tight', className)}>
      {value}
    </dd>
  </div>
);
