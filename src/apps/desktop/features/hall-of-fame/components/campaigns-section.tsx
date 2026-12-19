import type { ReactNode } from 'react';
import { SectionHeading, TeamCrest } from '@/components';
import { Skeleton } from '@/components/ui';
import type {
  EditionTeamGoals,
  HallOfFameCampaigns,
  HallOfFameTeam,
  HallOfFameTournament,
} from '@/features/season/hall-of-fame';
import { cn, formatDecimal } from '@/lib';
import { getCompetitionRanks, getOwnerLabel, KICKER_CLASS } from '../utils';
import {
  EmptyNote,
  ErrorNote,
  getCellClass,
  getRankClass,
  HallTable,
  InitialsAvatar,
  MineBadge,
} from './hall-primitives';

const formatGoalDifference = (value: number) =>
  value > 0 ? `+${value}` : `${value}`;

type CampaignCardProps = {
  kicker: string;
  side: HallOfFameTeam;
  tournament: HallOfFameTournament;
  value: number | string;
  valueLabel: string;
  valueClass: string;
  stats: { label: string; value: string }[];
  meId?: string;
};

const CampaignCard = ({
  kicker,
  side,
  tournament,
  value,
  valueLabel,
  valueClass,
  stats,
  meId,
}: CampaignCardProps) => {
  const isMine = !!meId && side.owner?.id === meId;

  return (
    <article
      className={cn(
        'flex min-w-0 flex-col gap-3.5 rounded-2xl border bg-card p-5.5',
        isMine && 'border-accent/35',
      )}
    >
      <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
        {kicker}
      </span>
      <div className={'flex items-center gap-3'}>
        <TeamCrest
          size={'lg'}
          crestUrl={side.team.crestUrl}
          className={'rounded-[10px] bg-muted p-1'}
        />
        <span className={'flex min-w-0 flex-col'}>
          <span className={'flex items-center gap-1.5'}>
            <span className={'truncate font-semibold text-[15px]'}>
              {side.team.name}
            </span>
            {isMine && <MineBadge />}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {`${getOwnerLabel(side)} · ${tournament.name}`}
          </span>
        </span>
      </div>
      <div className={'flex flex-wrap items-end gap-x-7 gap-y-3'}>
        <span className={'flex flex-col'}>
          <span
            className={cn(
              'font-black font-display text-[64px] leading-[0.85] tabular-nums',
              valueClass,
            )}
          >
            {value}
          </span>
          <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
            {valueLabel}
          </span>
        </span>
        <dl className={'mb-1 flex gap-5 tabular-nums'}>
          {stats.map((stat) => (
            <div key={stat.label} className={'flex flex-col-reverse'}>
              <dt className={'text-muted-foreground text-xs'}>{stat.label}</dt>
              <dd className={'font-bold text-[22px]'}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
};

type EditionGoals = EditionTeamGoals & { tournament: HallOfFameTournament };

// Melhor ataque/defesa entre todas as edições, a partir do melhor de cada
// edição que o backend já calcula.
const pickBest = (
  campaigns: HallOfFameCampaigns,
  key: 'bestAttack' | 'bestDefense',
) =>
  campaigns.attackDefenseByEdition
    .flatMap((edition): EditionGoals[] => {
      const entry = edition[key];
      return entry ? [{ ...entry, tournament: edition.tournament }] : [];
    })
    .reduce<EditionGoals | undefined>((best, entry) => {
      if (!best) return entry;
      const isBetter =
        key === 'bestAttack'
          ? entry.average > best.average
          : entry.average < best.average;
      return isBetter ? entry : best;
    }, undefined);

type CampaignsSectionProps = {
  campaigns?: HallOfFameCampaigns;
  isPending: boolean;
  isError: boolean;
  meId?: string;
};

export const CampaignsSection = ({
  campaigns,
  isPending,
  isError,
  meId,
}: CampaignsSectionProps) => {
  if (isPending)
    return (
      <div className={'flex flex-col gap-4'}>
        <div className={'grid grid-cols-3 gap-4'}>
          <Skeleton className={'h-56 rounded-2xl'} />
          <Skeleton className={'h-56 rounded-2xl'} />
          <Skeleton className={'h-56 rounded-2xl'} />
        </div>
        <Skeleton className={'h-80 w-full rounded-2xl'} />
      </div>
    );

  if (isError || !campaigns)
    return <ErrorNote>{'Não foi possível carregar as campanhas.'}</ErrorNote>;

  const byPoints = campaigns.bestGroupCampaignsByPoints[0];
  const byGoalDifference = campaigns.bestGroupCampaignsByGoalDifference[0];
  const showGoalDifference =
    byGoalDifference &&
    (byGoalDifference.team.id !== byPoints?.team.id ||
      byGoalDifference.tournament.id !== byPoints?.tournament.id);
  const bestAttack = pickBest(campaigns, 'bestAttack');
  const bestDefense = pickBest(campaigns, 'bestDefense');
  const ownerRanks = getCompetitionRanks(
    campaigns.ownerRecords,
    (row) => `${row.winPercentage}|${row.points}`,
  );

  const cards: ReactNode[] = [
    byPoints && (
      <CampaignCard
        key={'points'}
        kicker={'Melhor campanha · fase de grupos'}
        side={byPoints}
        tournament={byPoints.tournament}
        value={byPoints.standing.points}
        valueLabel={`pontos · ${formatDecimal(byPoints.standing.winPercentage)}%`}
        valueClass={'text-success'}
        stats={[
          {
            label: 'saldo',
            value: formatGoalDifference(byPoints.standing.goalDifference),
          },
          {
            label: 'campanha',
            value: `${byPoints.standing.wins}V ${byPoints.standing.draws}E ${byPoints.standing.losses}D`,
          },
        ]}
        meId={meId}
      />
    ),
    showGoalDifference && (
      <CampaignCard
        key={'goal-difference'}
        kicker={'Maior saldo · fase de grupos'}
        side={byGoalDifference}
        tournament={byGoalDifference.tournament}
        value={formatGoalDifference(byGoalDifference.standing.goalDifference)}
        valueLabel={'saldo de gols'}
        valueClass={'text-success'}
        stats={[
          { label: 'pontos', value: `${byGoalDifference.standing.points}` },
          {
            label: 'gols',
            value: `${byGoalDifference.standing.goalsFor}:${byGoalDifference.standing.goalsAgainst}`,
          },
        ]}
        meId={meId}
      />
    ),
    bestAttack && (
      <CampaignCard
        key={'attack'}
        kicker={'Melhor ataque · numa edição'}
        side={bestAttack}
        tournament={bestAttack.tournament}
        value={bestAttack.goalsFor}
        valueLabel={'gols marcados'}
        valueClass={'text-value'}
        stats={[
          { label: 'jogos', value: `${bestAttack.matches}` },
          { label: 'por jogo', value: formatDecimal(bestAttack.average) },
        ]}
        meId={meId}
      />
    ),
    bestDefense && (
      <CampaignCard
        key={'defense'}
        kicker={'Melhor defesa · numa edição'}
        side={bestDefense}
        tournament={bestDefense.tournament}
        value={bestDefense.goalsAgainst}
        valueLabel={'gols sofridos'}
        valueClass={'text-info'}
        stats={[
          { label: 'jogos', value: `${bestDefense.matches}` },
          { label: 'por jogo', value: formatDecimal(bestDefense.average) },
        ]}
        meId={meId}
      />
    ),
  ].filter(Boolean);

  return (
    <>
      {cards.length > 0 && (
        <div
          className={
            'grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-4'
          }
        >
          {cards}
        </div>
      )}

      <section className={'flex flex-col gap-3.5'}>
        <SectionHeading
          as={'h3'}
          title={'Aproveitamento histórico'}
          count={'todas as edições do formato'}
        />
        {campaigns.ownerRecords.length === 0 ? (
          <EmptyNote>
            {'Nenhum dono disputou uma edição encerrada ainda.'}
          </EmptyNote>
        ) : (
          <HallTable
            columns={[
              { label: '#', className: 'w-14 text-center' },
              { label: 'Dono' },
              { label: 'Edições', className: 'w-20 text-right' },
              { label: 'J', className: 'w-14 text-right' },
              { label: 'V', className: 'w-14 text-right' },
              { label: 'E', className: 'w-14 text-right' },
              { label: 'D', className: 'w-14 text-right' },
              { label: 'SG', className: 'w-16 text-right' },
              { label: 'Aproveitamento', className: 'w-[28%]' },
            ]}
          >
            {campaigns.ownerRecords.map((row, index) => {
              const rank = ownerRanks[index];
              const isMine = row.owner.id === meId;
              const cellClass = getCellClass(isMine);
              const numberClass = cn(cellClass, 'text-right tabular-nums');

              return (
                <tr key={row.owner.id} className={'hover:bg-muted/30'}>
                  <td className={cn(cellClass, getRankClass(rank))}>{rank}</td>
                  <th
                    scope={'row'}
                    className={cn(cellClass, 'text-left font-semibold')}
                  >
                    <span className={'flex items-center gap-2.5'}>
                      <InitialsAvatar
                        name={row.owner.name}
                        className={cn(rank === 1 && 'border-2 border-value')}
                      />
                      {row.owner.name}
                      {isMine && <MineBadge />}
                    </span>
                  </th>
                  <td className={numberClass}>{row.editions}</td>
                  <td className={numberClass}>{row.played}</td>
                  <td className={cn(numberClass, 'text-success')}>
                    {row.wins}
                  </td>
                  <td className={numberClass}>{row.draws}</td>
                  <td className={numberClass}>{row.losses}</td>
                  <td className={cn(numberClass, 'text-muted-foreground')}>
                    {formatGoalDifference(row.goalDifference)}
                  </td>
                  <td className={cellClass}>
                    <span className={'flex items-center gap-3'}>
                      <span
                        className={
                          'h-1 flex-1 overflow-hidden rounded-full bg-muted'
                        }
                      >
                        <span
                          className={cn(
                            'block h-full rounded-full',
                            rank === 1 ? 'bg-success' : 'bg-border-strong',
                          )}
                          style={{ width: `${row.winPercentage}%` }}
                        />
                      </span>
                      <span
                        className={
                          'w-14 text-right font-mono font-semibold tabular-nums'
                        }
                      >
                        {`${formatDecimal(row.winPercentage)}%`}
                      </span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </HallTable>
        )}
      </section>
    </>
  );
};
