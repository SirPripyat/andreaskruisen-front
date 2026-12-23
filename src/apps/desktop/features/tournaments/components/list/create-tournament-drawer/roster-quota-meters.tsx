import {
  type ConfederationQuotasFormValues,
  QUOTA_CONFEDERATIONS,
  type SelectedTeamEntry,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { QUOTA_BAR_CLASSES } from '@/shared/features/tournaments';

type RosterQuotaMetersProps = {
  quotas: ConfederationQuotasFormValues;
  selectedTeams: Map<string, SelectedTeamEntry>;
};

// Quantas vagas de cada confederação o elenco já ocupa (pela região do
// clube). O que sobrar é sorteado dentro da cota ao criar.
export const RosterQuotaMeters = ({
  quotas,
  selectedTeams,
}: RosterQuotaMetersProps) => {
  const entries = Array.from(selectedTeams.values());

  return (
    <div className={'flex flex-col gap-3 border-t pt-4'}>
      <span
        className={
          'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
        }
      >
        {'Cotas por região'}
      </span>
      {QUOTA_CONFEDERATIONS.filter(
        (confederation) => (quotas[confederation] ?? 0) > 0,
      ).map((confederation) => {
        const total = quotas[confederation] ?? 0;
        const used = entries.filter(
          (entry) => entry.team.confederation === confederation,
        ).length;
        return (
          <div key={confederation} className={'flex flex-col gap-1.5'}>
            <div className={'flex justify-between font-mono text-xs'}>
              <span className={'flex items-center gap-1.5 font-semibold'}>
                <span
                  aria-hidden={'true'}
                  className={cn(
                    'size-1.5 rounded-full',
                    QUOTA_BAR_CLASSES[confederation],
                  )}
                />
                {confederation}
              </span>
              <span
                className={cn(
                  used === total && 'text-success',
                  used < total && 'text-muted-foreground',
                  used > total && 'text-destructive',
                )}
              >
                {`${used}/${total}`}
              </span>
            </div>
            <div
              aria-hidden={'true'}
              className={'h-1.5 overflow-hidden rounded-full bg-border'}
            >
              <div
                className={cn(
                  'h-full rounded-full transition-all',
                  QUOTA_BAR_CLASSES[confederation],
                )}
                style={{
                  width: `${total > 0 ? Math.min(100, (used / total) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
