import {
  CONFEDERATION_LABELS,
  type Confederation,
  QUOTA_CONFEDERATIONS,
  type QuotaConfederation,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { QUOTA_BAR_CLASSES } from '@/shared/features/tournaments';

type ConfederationDotProps = {
  confederation?: Confederation | null;
};

const isQuotaConfederation = (
  confederation: Confederation,
): confederation is QuotaConfederation =>
  (QUOTA_CONFEDERATIONS as readonly Confederation[]).includes(confederation);

// Bolinha com a cor da região do clube (mesmas cores das cotas). Sem
// confederação conhecida, não mostra nada.
export const ConfederationDot = ({ confederation }: ConfederationDotProps) => {
  if (!confederation) return null;
  const label = `${confederation} · ${CONFEDERATION_LABELS[confederation]}`;

  return (
    <span
      role={'img'}
      aria-label={label}
      title={label}
      className={cn(
        'size-2 shrink-0 rounded-full',
        isQuotaConfederation(confederation)
          ? QUOTA_BAR_CLASSES[confederation]
          : 'bg-muted-foreground',
      )}
    />
  );
};
