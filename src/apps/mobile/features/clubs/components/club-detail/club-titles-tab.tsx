import { TrophyIcon } from 'lucide-react';
import { Link } from 'react-router';
import { SectionTitle } from '@/apps/mobile/components';
import { Skeleton } from '@/components/ui';
import type { ClubTitle } from '@/features/season/clubs';
import { TOURNAMENT_FORMAT_LABELS } from '@/features/season/tournaments';
import { cn, pluralize } from '@/lib';
import { TournamentFormatIcon } from '@/shared/features/tournaments';
import { CARD_CLASSES, PILL_CLASSES } from './club-detail-constants';

const groupBySeason = (titles: ClubTitle[]) =>
  titles.reduce<{ seasonName: string; titles: ClubTitle[] }[]>(
    (groups, title) => {
      const group = groups.find((item) => item.seasonName === title.seasonName);
      if (group) group.titles.push(title);
      else groups.push({ seasonName: title.seasonName, titles: [title] });
      return groups;
    },
    [],
  );

const pluralTitles = (count: number) =>
  `${count} ${pluralize(count, 'título', 'títulos')}`;

type ClubTitlesTabProps = {
  titles: ClubTitle[];
  isPending: boolean;
};

export const ClubTitlesTab = ({ titles, isPending }: ClubTitlesTabProps) => {
  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-24 w-full rounded-2xl'} />
        <Skeleton className={'h-40 w-full rounded-2xl'} />
      </div>
    );

  if (titles.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {'Este time ainda não foi campeão de nenhum torneio.'}
      </p>
    );

  const seasons = groupBySeason(titles);

  return (
    <div className={'flex flex-col gap-6'}>
      <article
        className={
          'flex items-center gap-3.5 rounded-2xl border border-value/45 bg-warning-surface/60 p-4'
        }
      >
        <span
          className={
            'grid size-13 shrink-0 place-items-center rounded-xl bg-warning-surface text-value'
          }
        >
          <TrophyIcon className={'size-6.5'} />
        </span>
        <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span
            className={
              'font-mono font-semibold text-[10px] text-value uppercase tracking-wider'
            }
          >
            {'Sala de troféus'}
          </span>
          <span
            className={
              'truncate font-display font-extrabold text-2xl uppercase leading-none'
            }
          >
            {seasons.length === 1
              ? 'Em 1 temporada'
              : `Em ${seasons.length} temporadas`}
          </span>
        </div>
        <div className={'flex shrink-0 flex-col items-end'}>
          <span
            className={
              'font-display font-extrabold text-[44px] text-value leading-[0.9] tabular-nums'
            }
          >
            {titles.length}
          </span>
          <span
            className={
              'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider'
            }
          >
            {pluralize(titles.length, 'título', 'títulos')}
          </span>
        </div>
      </article>

      {seasons.map((season) => (
        <section key={season.seasonName} className={'flex flex-col gap-2.5'}>
          <SectionTitle
            title={`Temporada ${season.seasonName}`}
            count={pluralTitles(season.titles.length)}
          />
          <ul className={CARD_CLASSES}>
            {season.titles.map((title) => (
              <li
                key={title.tournamentId}
                className={'border-b last:border-b-0'}
              >
                <Link
                  to={`/tournaments/${title.tournamentId}`}
                  className={
                    'flex items-center gap-3 px-3.5 py-3 active:bg-muted'
                  }
                >
                  <span
                    className={
                      'grid size-11 shrink-0 place-items-center rounded-xl bg-warning-surface text-value'
                    }
                  >
                    <TournamentFormatIcon
                      format={title.format}
                      className={'size-5'}
                    />
                  </span>
                  <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                    <span
                      className={
                        'truncate font-semibold text-[15px] leading-tight'
                      }
                    >
                      {title.tournamentName}
                    </span>
                    <span
                      className={
                        'truncate font-mono text-[11px] text-muted-foreground'
                      }
                    >
                      {TOURNAMENT_FORMAT_LABELS[title.format]}
                    </span>
                  </span>
                  <span
                    className={cn(
                      PILL_CLASSES,
                      'bg-warning-surface text-value',
                    )}
                  >
                    {'Campeão'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
