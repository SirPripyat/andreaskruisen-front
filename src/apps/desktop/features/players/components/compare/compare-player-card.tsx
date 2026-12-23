import { ArrowLeftRightIcon, XIcon } from 'lucide-react';
import { Link } from 'react-router';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type { PlayerDetail } from '@/features/season/players';
import {
  calculateAge,
  cn,
  getOverallRatingClassName,
  PREFERRED_FOOT_LABELS,
} from '@/lib';
import {
  COMPARE_SLOT_STYLES,
  CompareSlotMarker,
} from '@/shared/features/players';
import { KICKER_CLASS, PILL_CLASS } from '../../utils';
import { PlayerAvatar } from '../player-avatar';

const ICON_BUTTON_CLASS =
  'size-10 border-border text-muted-foreground hover:bg-muted';

type ComparePlayerCardProps = {
  player: PlayerDetail;
  index: number;
  leads: number;
  totalAttributes: number;
  onSwap: () => void;
  onRemove: () => void;
};

export const ComparePlayerCard = ({
  player,
  index,
  leads,
  totalAttributes,
  onSwap,
  onRemove,
}: ComparePlayerCardProps) => {
  const rating = player.latestRating;
  const overall = rating ? Math.round(rating.overallRating) : null;
  const primaryPosition =
    player.positions.find((position) => position.isPrimary) ??
    player.positions[0];
  const kicker = [
    primaryPosition?.position,
    `${calculateAge(player.birthdate)} anos`,
    PREFERRED_FOOT_LABELS[player.preferredFoot] ?? player.preferredFoot,
  ]
    .filter(Boolean)
    .join(' · ');
  const stats = [
    { label: 'Habilidades', value: rating ? `${rating.skillMoves} ★` : '—' },
    { label: 'Pé fraco', value: rating ? `${rating.weakFootAbility} ★` : '—' },
    { label: 'Lidera em', value: `${leads} de ${totalAttributes}` },
  ];

  return (
    <article
      className={'flex min-w-0 flex-col gap-4.5 rounded-2xl border bg-card p-5'}
    >
      <div className={'flex items-center justify-between'}>
        <CompareSlotMarker index={index} />
        <div className={'flex gap-2'}>
          <Button
            variant={'ghost'}
            size={'icon-lg'}
            type={'button'}
            aria-label={`Trocar ${player.name}`}
            onClick={onSwap}
            className={ICON_BUTTON_CLASS}
          >
            <ArrowLeftRightIcon />
          </Button>
          <Button
            variant={'ghost'}
            size={'icon-lg'}
            type={'button'}
            aria-label={`Remover ${player.name}`}
            onClick={onRemove}
            className={ICON_BUTTON_CLASS}
          >
            <XIcon />
          </Button>
        </div>
      </div>

      <div className={'flex items-center gap-3.5'}>
        <div
          className={cn(
            'rounded-xl ring-2 ring-offset-2 ring-offset-card',
            COMPARE_SLOT_STYLES[index].ringClass,
          )}
        >
          <PlayerAvatar name={player.name} photoUrl={player.photoUrl} />
        </div>
        <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
          <span className={cn(KICKER_CLASS, 'truncate')}>{kicker}</span>
          <Link
            to={`/players/${player.id}`}
            className={
              'truncate font-black font-display text-[32px] uppercase leading-[0.95] hover:underline'
            }
          >
            {player.name}
          </Link>
        </div>
        {overall !== null && (
          <span
            className={cn(
              'flex size-15 shrink-0 flex-col items-center justify-center rounded-2xl',
              getOverallRatingClassName(overall),
            )}
          >
            <span
              className={
                'font-display font-extrabold text-[30px] tabular-nums leading-none'
              }
            >
              {overall}
            </span>
            <span
              className={'font-mono font-semibold text-[9px] tracking-[0.08em]'}
            >
              {'OVR'}
            </span>
          </span>
        )}
      </div>

      <div className={'flex flex-wrap gap-2'}>
        <Link
          to={`/teams/${player.team.id}`}
          className={cn(
            PILL_CLASS,
            'bg-muted pl-1 transition-colors hover:bg-border-strong',
          )}
        >
          <TeamCrest size={'xs'} crestUrl={player.team.crestUrl} />
          {player.team.name}
        </Link>
        <span className={cn(PILL_CLASS, 'bg-muted pl-1')}>
          <img
            src={player.nationality.flagUrl}
            alt={''}
            className={'size-4.5 rounded-full object-cover'}
          />
          {player.nationality.name}
        </span>
      </div>

      <dl className={'mt-auto grid grid-cols-3 gap-3 border-t pt-3.5'}>
        {stats.map((stat) => (
          <div key={stat.label} className={'flex flex-col gap-1'}>
            <dt className={KICKER_CLASS}>{stat.label}</dt>
            <dd className={'font-mono text-sm'}>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
};
