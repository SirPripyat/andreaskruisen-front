import type { GoalLeader } from '@/features/season/tournaments';
import { cn, getInitials } from '@/lib';
import { CARD_CLASSES } from './club-detail-constants';

export type LeaderTone = 'goals' | 'assists';

const TONE_CLASSES: Record<
  LeaderTone,
  { text: string; bar: string; ring: string; card: string }
> = {
  goals: {
    text: 'text-value',
    bar: 'bg-value',
    ring: 'border-value',
    card: 'border-value/45 bg-warning-surface/60',
  },
  assists: {
    text: 'text-info',
    bar: 'bg-info',
    ring: 'border-info',
    card: 'border-info/45 bg-info-surface',
  },
};

type PlayerAvatarProps = {
  leader: GoalLeader;
  className?: string;
};

const PlayerAvatar = ({ leader, className }: PlayerAvatarProps) => (
  <span
    className={cn(
      'relative grid shrink-0 place-items-center overflow-hidden rounded-full border bg-muted font-semibold text-muted-foreground',
      className,
    )}
  >
    {getInitials(leader.player.name)}
    {leader.player.photoUrl && (
      <img
        src={leader.player.photoUrl}
        alt={''}
        className={'absolute inset-0 size-full object-cover'}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    )}
  </span>
);

type ClubLeaderHeroProps = {
  leader: GoalLeader;
  kicker: string;
  unit: string;
  tone: LeaderTone;
};

// Cartão de destaque do líder, igual ao do LeadersBoard do torneio.
export const ClubLeaderHero = ({
  leader,
  kicker,
  unit,
  tone,
}: ClubLeaderHeroProps) => {
  const classes = TONE_CLASSES[tone];

  return (
    <article
      className={cn(
        'flex items-center gap-3.5 rounded-2xl border p-4',
        classes.card,
      )}
    >
      <PlayerAvatar
        leader={leader}
        className={cn('size-13 border-2 text-base', classes.ring)}
      />
      <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
        <span
          className={cn(
            'font-mono font-semibold text-[10px] uppercase tracking-wider',
            classes.text,
          )}
        >
          {kicker}
        </span>
        <span
          className={
            'truncate font-display font-extrabold text-2xl uppercase leading-none'
          }
        >
          {leader.player.name}
        </span>
        <span className={'truncate font-mono text-muted-foreground text-xs'}>
          {leader.player.position}
        </span>
      </div>
      <div className={'flex shrink-0 flex-col items-end'}>
        <span
          className={cn(
            'font-display font-extrabold text-[44px] leading-[0.9] tabular-nums',
            classes.text,
          )}
        >
          {leader.count}
        </span>
        <span
          className={
            'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider'
          }
        >
          {unit}
        </span>
      </div>
    </article>
  );
};

type ClubLeadersListProps = {
  leaders: GoalLeader[];
  // Posição do primeiro item da lista (2 quando o líder já está no hero).
  startRank: number;
  max: number;
  tone: LeaderTone;
};

export const ClubLeadersList = ({
  leaders,
  startRank,
  max,
  tone,
}: ClubLeadersListProps) => {
  const classes = TONE_CLASSES[tone];

  return (
    <ol className={CARD_CLASSES}>
      {leaders.map((leader, index) => {
        const rank = startRank + index;

        return (
          <li
            key={leader.player.id}
            className={
              'flex items-center gap-2.5 border-b px-3.5 py-2.5 last:border-b-0'
            }
          >
            <span
              className={cn(
                'w-5.5 shrink-0 text-center font-mono font-semibold text-xs tabular-nums',
                rank <= 3 ? classes.text : 'text-muted-foreground',
              )}
            >
              {rank}
            </span>
            <PlayerAvatar leader={leader} className={'size-8 text-[11px]'} />
            <div className={'flex min-w-0 flex-1 flex-col'}>
              <span className={'truncate font-semibold text-sm'}>
                {leader.player.name}
              </span>
              <span
                className={
                  'truncate font-mono text-[11px] text-muted-foreground'
                }
              >
                {leader.player.position}
              </span>
            </div>
            <div className={'flex w-14 shrink-0 flex-col items-end gap-1'}>
              <span
                className={
                  'font-display font-extrabold text-[22px] leading-none tabular-nums'
                }
              >
                {leader.count}
              </span>
              <span
                className={
                  'h-0.75 w-full overflow-hidden rounded-full bg-muted'
                }
              >
                <span
                  className={cn(
                    'block h-full rounded-full',
                    rank === 1 ? classes.bar : 'bg-border-strong',
                  )}
                  style={{
                    width: `${max > 0 ? (leader.count / max) * 100 : 0}%`,
                  }}
                />
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
