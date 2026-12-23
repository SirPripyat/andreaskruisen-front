import { SectionHeading } from '@/components';
import type { HallOfFameMvp } from '@/features/season/hall-of-fame';
import { cn } from '@/lib';
import {
  EmptyNote,
  getCellClass,
  HallTable,
  MineBadge,
  PlayerAvatar,
} from './hall-primitives';

type MvpWinnersSectionProps = {
  mvps: HallOfFameMvp[];
  myTeamId?: string | null;
};

// Craque do Campeonato de cada edição, da mais recente pra mais antiga.
export const MvpWinnersSection = ({
  mvps,
  myTeamId,
}: MvpWinnersSectionProps) => (
  <section className={'flex min-w-0 flex-col gap-3.5'}>
    <SectionHeading
      as={'h3'}
      title={'Craque do Campeonato'}
      count={'eleito pelos técnicos'}
    />
    {mvps.length === 0 ? (
      <EmptyNote>{'Nenhuma eleição de craque encerrada ainda.'}</EmptyNote>
    ) : (
      <HallTable
        columns={[
          { label: 'Edição' },
          { label: 'Craque' },
          { label: 'Pontos', className: 'w-24 text-right' },
        ]}
      >
        {[...mvps].reverse().map((mvp) => {
          const isMine = mvp.team.id === myTeamId;
          const cellClass = getCellClass(isMine);

          return (
            <tr key={mvp.tournament.id} className={'hover:bg-muted/30'}>
              <th
                scope={'row'}
                className={cn(
                  cellClass,
                  'text-left font-mono font-semibold text-[13px]',
                )}
              >
                {mvp.tournament.name}
              </th>
              <td className={cellClass}>
                <span className={'flex items-center gap-2.5'}>
                  <PlayerAvatar
                    player={mvp.player}
                    className={'border-2 border-value'}
                  />
                  <span className={'flex min-w-0 flex-col'}>
                    <span className={'flex items-center gap-1.5'}>
                      <span className={'truncate font-semibold'}>
                        {mvp.player.name}
                      </span>
                      {isMine && <MineBadge label={'Seu time'} />}
                    </span>
                    <span className={'truncate text-muted-foreground text-xs'}>
                      {mvp.owner
                        ? `${mvp.team.name} · ${mvp.owner.name}`
                        : mvp.team.name}
                    </span>
                  </span>
                </span>
              </td>
              <td className={cn(cellClass, 'text-right')}>
                <span className={'flex flex-col items-end'}>
                  <span
                    className={
                      'font-display font-extrabold text-[22px] text-value tabular-nums leading-none'
                    }
                  >
                    {mvp.points}
                  </span>
                  <span
                    className={'font-mono text-[11px] text-muted-foreground'}
                  >
                    {`de ${mvp.maxPoints}`}
                  </span>
                </span>
              </td>
            </tr>
          );
        })}
      </HallTable>
    )}
  </section>
);
