import type {
  RosterAutoOrigin,
  SelectedTeamEntry,
} from '@/features/season/tournaments';
import { pluralize } from '@/lib';

type RosterOriginBarProps = {
  selectedTeams: Map<string, SelectedTeamEntry>;
  origins: ReadonlyMap<string, RosterAutoOrigin>;
};

// Quantos times foram escolhidos à mão e quantos vieram de "melhores" ou
// do sorteio.
export const RosterOriginBar = ({
  selectedTeams,
  origins,
}: RosterOriginBarProps) => {
  const ids = Array.from(selectedTeams.keys());
  const total = ids.length;
  const best = ids.filter((id) => origins.get(id) === 'best').length;
  const drawn = ids.filter((id) => origins.get(id) === 'draw').length;
  const manual = total - best - drawn;
  const width = (value: number) => `${total > 0 ? (value / total) * 100 : 0}%`;

  return (
    <div className={'flex flex-col gap-2.5 border-t pt-4'}>
      <span
        className={
          'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
        }
      >
        {'Origem dos times'}
      </span>
      <div aria-hidden={'true'} className={'flex h-2 gap-0.75'}>
        {manual > 0 && (
          <span
            className={'rounded-full bg-foreground'}
            style={{ width: width(manual) }}
          />
        )}
        {best > 0 && (
          <span
            className={'rounded-full bg-value'}
            style={{ width: width(best) }}
          />
        )}
        {drawn > 0 && (
          <span
            className={'rounded-full bg-info'}
            style={{ width: width(drawn) }}
          />
        )}
      </div>
      <div
        className={'flex flex-wrap justify-between gap-x-3 font-mono text-xs'}
      >
        <span>{`${manual} ${pluralize(manual, 'escolhido', 'escolhidos')} à mão`}</span>
        {best > 0 && (
          <span className={'text-value'}>
            {`${best} ${pluralize(best, 'melhor', 'melhores')}`}
          </span>
        )}
        {drawn > 0 && (
          <span className={'text-info'}>
            {`${drawn} ${pluralize(drawn, 'sorteado', 'sorteados')}`}
          </span>
        )}
      </div>
    </div>
  );
};
