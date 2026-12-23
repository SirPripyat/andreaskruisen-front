import { GitCompareArrowsIcon } from 'lucide-react';
import { Link } from 'react-router';
import { TeamCrest, TooltipWrapper } from '@/components';
import { Button } from '@/components/ui';
import { FavoriteButton } from '@/features/season/favorites';
import {
  getPlayerComparePath,
  getRatingHighlights,
  type PlayerDetail,
} from '@/features/season/players';
import {
  calculateAge,
  cn,
  getOverallRatingClassName,
  PREFERRED_FOOT_LABELS,
} from '@/lib';
import { KICKER_CLASS, PILL_CLASS } from '../../utils';
import { PlayerAvatar } from '../player-avatar';
import { PlayerHeroSeasonPanel } from './player-hero-season-panel';
import { RatingBar } from './rating-bar';

type PlayerHeroProps = {
  player: PlayerDetail;
  isGoalkeeper: boolean;
};

// Identidade do jogador à esquerda (foto, nome, clube, OVR, médias por
// grupo, posições e especialidades) e a temporada no painel de destaque.
export const PlayerHero = ({ player, isGoalkeeper }: PlayerHeroProps) => {
  const rating = player.latestRating;
  const overall = rating ? Math.round(rating.overallRating) : null;
  const highlights = rating ? getRatingHighlights(rating, isGoalkeeper) : [];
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

  return (
    <section
      aria-label={'Resumo do jogador'}
      className={'flex flex-wrap overflow-hidden rounded-2xl'}
    >
      <div
        className={
          'flex min-w-0 flex-[2_1_560px] flex-col gap-6 rounded-l-2xl border px-8 py-7'
        }
      >
        <div className={'flex items-center gap-5'}>
          <PlayerAvatar
            name={player.name}
            photoUrl={player.photoUrl}
            size={'xl'}
          />

          <div className={'flex min-w-0 flex-1 flex-col gap-2'}>
            <span className={KICKER_CLASS}>{kicker}</span>
            <h1
              className={
                'truncate font-black font-display text-[60px] uppercase leading-[0.88]'
              }
            >
              {player.name}
            </h1>
            <div className={'flex flex-wrap items-center gap-2'}>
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
          </div>

          <div className={'flex shrink-0 items-start gap-3 self-start'}>
            <TooltipWrapper label={'Comparar com outros jogadores'}>
              <Button
                variant={'ghost'}
                size={'icon-sm'}
                aria-label={'Comparar'}
                render={<Link to={getPlayerComparePath([player.id])} />}
                nativeButton={false}
              >
                <GitCompareArrowsIcon />
              </Button>
            </TooltipWrapper>
            <FavoriteButton
              playerId={player.id}
              isFavorite={player.isFavorite}
            />
            {overall !== null && (
              <span
                className={cn(
                  'flex size-19 flex-col items-center justify-center gap-0.5 rounded-2xl',
                  getOverallRatingClassName(overall),
                )}
              >
                <span
                  className={
                    'font-display font-extrabold text-[38px] tabular-nums leading-none'
                  }
                >
                  {overall}
                </span>
                <span
                  className={
                    'font-mono font-semibold text-[10px] tracking-[0.08em]'
                  }
                >
                  {'OVR'}
                </span>
              </span>
            )}
          </div>
        </div>

        {highlights.length > 0 && (
          <div
            className={
              'grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-4'
            }
          >
            {highlights.map((highlight) => (
              <div key={highlight.label} className={'flex flex-col gap-2'}>
                <span className={'flex items-baseline justify-between gap-2'}>
                  <span className={cn(KICKER_CLASS, 'truncate')}>
                    {highlight.label}
                  </span>
                  <span
                    className={
                      'font-display font-extrabold text-[22px] tabular-nums leading-none'
                    }
                  >
                    {highlight.value}
                  </span>
                </span>
                <RatingBar value={highlight.value} />
              </div>
            ))}
          </div>
        )}

        <div
          className={
            'mt-auto flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t pt-4'
          }
        >
          <div className={'flex flex-wrap items-center gap-2'}>
            <span className={KICKER_CLASS}>{'Posições'}</span>
            {player.positions.map((position) => (
              <span
                key={position.position}
                className={cn(
                  PILL_CLASS,
                  'font-mono',
                  position.isPrimary
                    ? 'bg-foreground text-background'
                    : 'border border-border-strong',
                )}
              >
                {position.position}
              </span>
            ))}
          </div>

          {rating && rating.specialities.length > 0 && (
            <div className={'flex flex-wrap items-center gap-2'}>
              <span className={KICKER_CLASS}>{'Especialidades'}</span>
              {rating.specialities.map((speciality) => (
                <span key={speciality} className={cn(PILL_CLASS, 'bg-muted')}>
                  {speciality}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <PlayerHeroSeasonPanel player={player} />
    </section>
  );
};
