import { CoinsIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ClubDetails } from '@/features/season/clubs';
import { cn, formatNumber, pluralize } from '@/lib';
import { KICKER_CLASS } from './club-detail-constants';

const VALUE_CLASS =
  'truncate font-display font-extrabold text-[30px] uppercase leading-none';

const StatTile = ({
  label,
  value,
  sub,
}: {
  label: string;
  value: ReactNode;
  sub: ReactNode;
}) => (
  <div
    className={
      'flex min-w-0 flex-col gap-2 border-r px-5 py-4.5 last:border-r-0'
    }
  >
    <span className={KICKER_CLASS}>{label}</span>
    {value}
    <span className={'truncate text-[13px] text-muted-foreground'}>{sub}</span>
  </div>
);

const getCouponLabel = (couponBalance: number | null) => {
  if (!couponBalance) return 'Sem cupons de isenção';
  if (couponBalance === 1) return '1 cupom de isenção';
  return `${couponBalance} cupons de isenção`;
};

type ClubStatsProps = {
  club: ClubDetails;
};

// Faixa de números fixa acima das abas: saldo, campanha, artilheiro e
// garçom da temporada.
export const ClubStats = ({ club }: ClubStatsProps) => {
  const campaign = club.seasonCampaign;
  const topScorer = club.topScorers[0];
  const topAssist = club.topAssists[0];

  return (
    <section
      aria-label={'Números do time'}
      className={'grid grid-cols-4 overflow-hidden rounded-2xl border'}
    >
      <StatTile
        label={'Saldo'}
        value={
          <span className={'flex items-center gap-2'}>
            <CoinsIcon className={'size-5 shrink-0 text-value'} />
            <span className={cn(VALUE_CLASS, 'text-value tabular-nums')}>
              {club.coins === null ? '—' : formatNumber(club.coins)}
            </span>
          </span>
        }
        sub={
          club.coins === null
            ? 'Time sem treinador'
            : getCouponLabel(club.couponBalance)
        }
      />
      <StatTile
        label={'Campanha'}
        value={
          campaign ? (
            <span className={cn(VALUE_CLASS, 'flex gap-2.5 tabular-nums')}>
              <span className={'text-success'}>{campaign.wins}V</span>
              <span className={'text-warning'}>{campaign.draws}E</span>
              <span className={'text-critical'}>{campaign.losses}D</span>
            </span>
          ) : (
            <span className={cn(VALUE_CLASS, 'text-muted-foreground')}>
              {'—'}
            </span>
          )
        }
        sub={
          campaign
            ? `${campaign.goalsFor} gols pró · ${campaign.goalsAgainst} contra`
            : 'Nenhuma partida disputada'
        }
      />
      <StatTile
        label={'Artilheiro'}
        value={
          <span
            className={cn(VALUE_CLASS, !topScorer && 'text-muted-foreground')}
          >
            {topScorer?.player.name ?? '—'}
          </span>
        }
        sub={
          topScorer ? (
            <>
              <span className={'font-semibold text-foreground'}>
                {topScorer.count} {pluralize(topScorer.count, 'gol', 'gols')}
              </span>
              {' na temporada'}
            </>
          ) : (
            'Nenhum gol ainda'
          )
        }
      />
      <StatTile
        label={'Garçom'}
        value={
          <span
            className={cn(VALUE_CLASS, !topAssist && 'text-muted-foreground')}
          >
            {topAssist?.player.name ?? '—'}
          </span>
        }
        sub={
          topAssist ? (
            <>
              <span className={'font-semibold text-foreground'}>
                {topAssist.count} assist.
              </span>
              {' na temporada'}
            </>
          ) : (
            'Nenhuma assistência ainda'
          )
        }
      />
    </section>
  );
};
