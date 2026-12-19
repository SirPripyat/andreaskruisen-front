import type { NegotiationPlayerSummary } from '@/features/season/negotiations';

const LABEL_CLASS =
  'font-mono font-semibold text-[10px] uppercase tracking-widest opacity-85';

type SwapSideProps = {
  label: string;
  players: NegotiationPlayerSummary[];
  align: 'start' | 'end';
};

export const SwapSide = ({ label, players, align }: SwapSideProps) => (
  <div
    className={
      align === 'end'
        ? 'flex min-w-0 flex-col items-end gap-0.75 text-right'
        : 'flex min-w-0 flex-col gap-0.75'
    }
  >
    <span className={LABEL_CLASS}>{label}</span>
    {players.length > 0 ? (
      players.map((player) => (
        <span
          key={player.id}
          className={'w-full truncate font-bold text-[15px]'}
        >
          {player.name}
        </span>
      ))
    ) : (
      <span className={'text-[13px] italic opacity-85'}>
        {'Somente dinheiro'}
      </span>
    )}
  </div>
);
