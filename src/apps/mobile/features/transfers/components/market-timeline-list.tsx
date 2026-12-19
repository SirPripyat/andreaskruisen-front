import { SectionTitle } from '@/apps/mobile/components';
import { Skeleton } from '@/components/ui';
import { getErrorMessage, pluralize } from '@/lib';
import { useMobileMarketTimeline } from '../hooks';
import { MarketTeamFilterSheet } from './market-team-filter-sheet';
import { MarketTransferCard } from './market-transfer-card';

const SKELETON_COUNT = 3;

export const MarketTimelineList = () => {
  const {
    setTeamId,
    teams,
    selectedTeam,
    days,
    count,
    isPending,
    isError,
    error,
  } = useMobileMarketTimeline();

  return (
    <div className={'flex flex-col gap-6'}>
      <div className={'-mt-2 flex items-center justify-between gap-3'}>
        <MarketTeamFilterSheet
          teams={teams}
          selectedTeam={selectedTeam}
          onSelect={setTeamId}
        />
        {!isPending && !isError && (
          <span
            className={'shrink-0 font-mono text-[11px] text-muted-foreground'}
          >
            {`${count} ${pluralize(count, 'transferência', 'transferências')}`}
          </span>
        )}
      </div>

      {isPending ? (
        <div className={'flex flex-col gap-2.5'}>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <Skeleton
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
              key={index}
              className={'h-40 w-full rounded-2xl'}
            />
          ))}
        </div>
      ) : isError ? (
        <p className={'text-destructive text-sm'}>
          {getErrorMessage(
            error,
            'Não foi possível carregar as transferências.',
          )}
        </p>
      ) : days.length === 0 ? (
        <p className={'text-muted-foreground text-sm'}>
          {selectedTeam
            ? `Nenhuma transferência envolvendo ${selectedTeam.name}.`
            : 'Nenhuma transferência registrada ainda.'}
        </p>
      ) : (
        days.map((day) => (
          <section key={day.key} className={'flex flex-col gap-2.5'}>
            <SectionTitle title={day.title} count={day.transfers.length} />
            {day.transfers.map((transfer) => (
              <MarketTransferCard
                key={transfer.transferId}
                transfer={transfer}
              />
            ))}
          </section>
        ))
      )}
    </div>
  );
};
