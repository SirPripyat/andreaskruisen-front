import { Skeleton } from '@/components/ui';
import type {
  MatchHeadToHead,
  TeamSummary,
} from '@/features/season/tournaments';
import { cn, pluralize } from '@/lib';
import { SectionTitle } from '../../common';
import { HeadToHeadRecentList } from './head-to-head-recent-list';
import { HeadToHeadSummary } from './head-to-head-summary';

type HeadToHeadSectionProps = {
  // stacked: na lateral, embaixo da tabela. wide: no mata-mata, embaixo dos
  // gols, com o resumo e os últimos jogos lado a lado.
  layout: 'stacked' | 'wide';
  homeTeam: TeamSummary;
  awayTeam: TeamSummary;
  headToHead: MatchHeadToHead | undefined;
  isPending: boolean;
  // A partida já foi disputada: o retrospecto não conta ela.
  excludesThisMatch: boolean;
};

export const HeadToHeadSection = ({
  layout,
  homeTeam,
  awayTeam,
  headToHead,
  isPending,
  excludesThisMatch,
}: HeadToHeadSectionProps) => {
  const count = headToHead?.matchesCount ?? 0;
  const countLabel = headToHead
    ? `${count} ${pluralize(count, 'jogo', 'jogos')}`
    : undefined;
  const isWide = layout === 'wide';

  return (
    <section aria-labelledby={'h2h-title'} className={'flex flex-col gap-3.5'}>
      {isWide ? (
        <SectionTitle id={'h2h-title'} title={'Retrospecto'}>
          {countLabel && (
            <span className={'font-mono text-muted-foreground text-xs'}>
              {countLabel}
            </span>
          )}
        </SectionTitle>
      ) : (
        <div className={'flex items-center justify-between'}>
          <h2
            id={'h2h-title'}
            className={
              'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
            }
          >
            {'Retrospecto do confronto'}
          </h2>
          {countLabel && (
            <span className={'font-mono text-[11px] text-muted-foreground'}>
              {countLabel}
            </span>
          )}
        </div>
      )}

      {isPending && <Skeleton className={'h-40 rounded-[18px]'} />}

      {!isPending && headToHead && count === 0 && (
        <p
          className={
            'rounded-[18px] border bg-background/50 p-4 text-[13px] text-muted-foreground'
          }
        >
          {'Primeiro encontro entre os dois nesta temporada.'}
        </p>
      )}

      {!isPending && headToHead && count > 0 && (
        <div
          className={cn(
            isWide
              ? 'grid grid-cols-2 items-start gap-4'
              : 'overflow-hidden rounded-[18px] border bg-background/50',
          )}
        >
          <HeadToHeadSummary
            headToHead={headToHead}
            homeTeam={homeTeam}
            awayTeam={awayTeam}
            className={cn(isWide && 'rounded-[18px] border bg-background/50')}
          />
          <HeadToHeadRecentList
            matches={headToHead.recentMatches}
            homeTeam={homeTeam}
            awayTeam={awayTeam}
            className={cn(
              isWide
                ? 'overflow-hidden rounded-[18px] border bg-background/50'
                : 'border-t',
            )}
          />
        </div>
      )}

      {!isPending && count > 0 && excludesThisMatch && (
        <p className={'text-muted-foreground text-xs'}>
          {'Sem contar esta partida.'}
        </p>
      )}
    </section>
  );
};
