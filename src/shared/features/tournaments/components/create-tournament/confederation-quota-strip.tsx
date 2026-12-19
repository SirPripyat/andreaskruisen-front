import {
  type ConfederationQuotasFormValues,
  QUOTA_CONFEDERATIONS,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { QUOTA_BAR_CLASSES } from './confederation-quotas-fields';

type ConfederationQuotaStripProps = {
  quotas: ConfederationQuotasFormValues;
};

// Vagas por confederação no resumo da etapa de elenco (só as com vaga).
export const ConfederationQuotaStrip = ({
  quotas,
}: ConfederationQuotaStripProps) => (
  <ul className={'grid grid-cols-2 gap-2 @2xl:grid-cols-4'}>
    {QUOTA_CONFEDERATIONS.filter(
      (confederation) => (quotas[confederation] ?? 0) > 0,
    ).map((confederation) => (
      <li
        key={confederation}
        className={'flex flex-col gap-1.5 rounded-lg bg-background px-2.5 py-2'}
      >
        <div className={'flex justify-between gap-2 text-xs'}>
          <span className={'font-semibold'}>{confederation}</span>
          <span
            className={
              'font-mono font-semibold text-muted-foreground tabular-nums'
            }
          >
            {`${quotas[confederation]} vagas`}
          </span>
        </div>
        <span
          aria-hidden={'true'}
          className={cn('h-1 rounded-full', QUOTA_BAR_CLASSES[confederation])}
        />
      </li>
    ))}
  </ul>
);
