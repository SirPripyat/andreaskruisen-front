import { TicketPercentIcon } from 'lucide-react';
import type { ClubDetails } from '@/features/season/clubs';
import { formatNumber } from '@/lib';
import { LABEL_CLASSES, STAT_TILE_CLASSES } from './club-detail-constants';

const getCouponLabel = (couponBalance: number | null) => {
  if (!couponBalance) return 'Sem cupons';
  if (couponBalance === 1) return '1 cupom de isenção';
  return `${couponBalance} cupons de isenção`;
};

type ClubStatsProps = {
  club: ClubDetails;
};

// Saldo e artilheiro: ficam fixos acima das abas, como no TournamentStats.
export const ClubStats = ({ club }: ClubStatsProps) => {
  const topScorer = club.topScorers[0];

  return (
    <div className={'grid grid-cols-2 gap-2.5'}>
      <div className={STAT_TILE_CLASSES}>
        <span className={LABEL_CLASSES}>{'Saldo'}</span>
        <span
          className={
            'font-display font-extrabold text-[26px] text-value leading-none tabular-nums'
          }
        >
          {club.coins === null ? '—' : formatNumber(club.coins)}
        </span>
        <span
          className={
            'flex items-center gap-1 truncate font-mono text-[11px] text-muted-foreground'
          }
        >
          <TicketPercentIcon className={'size-3 shrink-0'} />
          {club.coins === null
            ? 'Time sem treinador'
            : getCouponLabel(club.couponBalance)}
        </span>
      </div>

      <div className={STAT_TILE_CLASSES}>
        <span className={LABEL_CLASSES}>{'Artilheiro'}</span>
        <span className={'truncate font-semibold text-[15px] leading-tight'}>
          {topScorer?.player.name ?? '—'}
        </span>
        <span className={'truncate font-mono text-value text-xs'}>
          {topScorer ? `${topScorer.count} gols` : 'Nenhum gol ainda'}
        </span>
      </div>
    </div>
  );
};
