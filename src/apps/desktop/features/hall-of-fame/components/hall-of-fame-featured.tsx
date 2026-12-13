import { ChevronRightIcon, ShieldIcon, TrophyIcon } from 'lucide-react';
import { StatusBadge } from '@/components';
import type {
  HallOfFameCampaigns,
  HallOfFameChampionEdition,
  HallOfFameTeam,
  HallOfFameTitles,
  TitleCount,
} from '@/features/season/tournaments';
import { cn, formatDecimal } from '@/lib';
import {
  formatPenaltiesFor,
  formatScoreFor,
  getCompetitionRanks,
  getOwnerLabel,
  getStreakTitle,
  KICKER_CLASS,
} from '../utils';

type HallOfFameFeaturedProps = {
  champions: HallOfFameChampionEdition[];
  titles?: HallOfFameTitles;
  campaigns?: HallOfFameCampaigns;
  formatLabel: string;
  // Liga não tem mata-mata (nem semifinal).
  hasKnockout: boolean;
  meId?: string;
};

const pluralize = (count: number, singular: string, plural: string) =>
  `${count} ${count === 1 ? singular : plural}`;

const describeMyTitles = (row: TitleCount, hasKnockout: boolean) => {
  const titles = pluralize(row.titles, 'título', 'títulos');
  const runnerUps = pluralize(row.runnerUps, 'vice', 'vices');

  if (!hasKnockout) return `${titles} e ${runnerUps}`;

  return `${titles}, ${runnerUps} e ${pluralize(row.semifinals, 'semifinal', 'semifinais')}`;
};

// Lado do painel dourado: escudo grande num quadro escuro + nome + dono.
const ChampionSide = ({
  side,
  caption,
  dimmed,
}: {
  side: HallOfFameTeam;
  caption: string;
  dimmed?: boolean;
}) => (
  <div
    className={cn(
      'flex min-w-0 flex-1 flex-col items-center gap-2 text-center',
      dimmed && 'opacity-70',
    )}
  >
    <span
      className={
        'flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black/15'
      }
    >
      {side.team.crestUrl ? (
        <img
          src={side.team.crestUrl}
          alt={side.team.name}
          className={'size-full object-contain p-1.5'}
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
      ) : (
        <ShieldIcon className={'size-6'} aria-hidden={true} />
      )}
    </span>
    <span
      className={
        'w-full truncate font-display font-extrabold text-[22px] uppercase leading-tight'
      }
    >
      {side.team.name}
    </span>
    <span className={'font-semibold text-xs'}>{caption}</span>
  </div>
);

const CurrentChampionPanel = ({
  edition,
}: {
  edition: HallOfFameChampionEdition;
}) => {
  const { champion, runnerUp, final } = edition;
  const score = final && champion && formatScoreFor(final, champion.team.id);
  const penalties =
    final && champion && formatPenaltiesFor(final, champion.team.id);

  return (
    <section
      className={
        'flex min-h-72 min-w-0 flex-[1_1_340px] flex-col gap-5 rounded-r-2xl bg-value p-8 text-accent-foreground'
      }
    >
      <div className={'flex flex-col gap-1'}>
        <span className={KICKER_CLASS}>
          {`Atual campeão · ${edition.tournament.name}`}
        </span>
        <span className={'text-[13px] text-accent-foreground/75'}>
          {score
            ? `Final · ${score}${penalties ? ` (${penalties} nos pênaltis)` : ''}`
            : 'Campeão na tabela'}
        </span>
      </div>

      {champion ? (
        <div className={'flex flex-1 items-center justify-center gap-3'}>
          <ChampionSide
            side={champion}
            caption={`${getOwnerLabel(champion)} · campeão`}
          />
          {runnerUp && (
            <>
              <span
                className={
                  'shrink-0 font-black font-display text-[40px] leading-none'
                }
              >
                {score ?? 'VS'}
              </span>
              <ChampionSide
                side={runnerUp}
                caption={`${getOwnerLabel(runnerUp)} · vice`}
                dimmed={true}
              />
            </>
          )}
        </div>
      ) : (
        <p
          className={
            'flex flex-1 items-center justify-center text-center font-display font-extrabold text-2xl uppercase'
          }
        >
          {'Sem campeão definido'}
        </p>
      )}
    </section>
  );
};

// Topo da página no mesmo desenho do "Seu torneio + Próximo jogo" da tela
// de Torneios: o dono com mais títulos à esquerda e o atual campeão no
// painel sólido à direita.
export const HallOfFameFeatured = ({
  champions,
  titles,
  campaigns,
  formatLabel,
  hasKnockout,
  meId,
}: HallOfFameFeaturedProps) => {
  const byOwner = titles?.byOwner ?? [];
  const leader = byOwner[0]?.titles ? byOwner[0] : undefined;
  const ranks = getCompetitionRanks(
    byOwner,
    (row) => `${row.titles}|${row.runnerUps}|${row.semifinals}`,
  );
  const myIndex = byOwner.findIndex((row) => row.owner.id === meId);
  const mine = byOwner[myIndex];

  const leaderTitles = leader
    ? champions
        .filter((edition) => edition.champion?.owner?.id === leader.owner.id)
        .reverse()
    : [];
  const leaderTeam = leaderTitles[leaderTitles.length - 1]?.champion?.team;
  const leaderStreak = leader
    ? titles?.streaks.find((streak) => streak.owner?.id === leader.owner.id)
    : undefined;
  const leaderRecord = leader
    ? campaigns?.ownerRecords.find((row) => row.owner.id === leader.owner.id)
    : undefined;

  return (
    <section aria-label={'Destaques'} className={'flex flex-wrap'}>
      <div
        className={
          'flex min-w-0 flex-[2_1_560px] flex-col gap-6 rounded-l-2xl border border-foreground/10 p-8'
        }
      >
        <div className={'flex items-center gap-4'}>
          <span
            className={
              'grid size-16 shrink-0 place-items-center rounded-2xl bg-warning-surface text-value'
            }
          >
            <TrophyIcon className={'size-7.5'} />
          </span>

          <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
            <span className={cn(KICKER_CLASS, 'text-value')}>
              {`Maior campeão · ${formatLabel}`}
            </span>
            <span
              className={
                'truncate font-display font-extrabold text-[34px] uppercase leading-none'
              }
            >
              {leader ? leader.owner.name : 'Ninguém ainda'}
            </span>
            <span className={'text-[13px] text-muted-foreground'}>
              {leaderTeam
                ? leaderTeam.name
                : 'Nenhum dono conquistou um título neste formato.'}
            </span>
          </div>

          {leaderStreak && (
            <StatusBadge tone={'value'} className={'self-start'}>
              {`${getStreakTitle(leaderStreak.length)} em sequência`}
            </StatusBadge>
          )}
        </div>

        {leader && (
          <div className={'flex flex-wrap items-end gap-x-10 gap-y-4'}>
            <div className={'flex flex-col gap-2'}>
              <span className={'text-[13px] text-muted-foreground'}>
                {'Títulos'}
              </span>
              <span
                className={
                  'font-black font-display text-[96px] text-value leading-[0.8]'
                }
              >
                {leader.titles}
              </span>
            </div>

            <dl className={'flex gap-7 pb-1 tabular-nums'}>
              <div className={'flex flex-col-reverse gap-0.5'}>
                <dt className={'text-muted-foreground text-xs'}>{'vices'}</dt>
                <dd className={'font-bold text-[26px]'}>{leader.runnerUps}</dd>
              </div>
              {hasKnockout && (
                <div className={'flex flex-col-reverse gap-0.5'}>
                  <dt className={'text-muted-foreground text-xs'}>
                    {'semifinais'}
                  </dt>
                  <dd className={'font-bold text-[26px]'}>
                    {leader.semifinals}
                  </dd>
                </div>
              )}
              {leaderRecord && (
                <div className={'flex flex-col-reverse gap-0.5'}>
                  <dt className={'text-muted-foreground text-xs'}>
                    {'aproveitamento'}
                  </dt>
                  <dd className={'font-bold text-[26px] text-success'}>
                    {`${formatDecimal(leaderRecord.winPercentage)}%`}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {leaderTitles.length > 0 && (
          <ol
            aria-label={'Títulos do maior campeão'}
            className={'flex flex-wrap items-center gap-2'}
          >
            {leaderTitles.map((edition, index) => (
              <li
                key={edition.tournament.id}
                className={'flex items-center gap-2'}
              >
                {index > 0 && (
                  <span
                    aria-hidden={true}
                    className={'h-px w-5 bg-border-strong'}
                  />
                )}
                <span
                  className={
                    'inline-flex h-7.5 items-center gap-1.5 rounded-full bg-warning-surface px-3 font-semibold text-value text-xs'
                  }
                >
                  <TrophyIcon className={'size-3.5'} />
                  {edition.tournament.name}
                </span>
              </li>
            ))}
          </ol>
        )}

        <div
          className={
            'mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4'
          }
        >
          <span className={'text-[13px] text-muted-foreground'}>
            {'Você: '}
            <span className={'font-semibold text-foreground'}>
              {mine
                ? `${describeMyTitles(mine, hasKnockout)} · ${ranks[myIndex]}º no ranking de donos`
                : `ainda sem ${hasKnockout ? 'semifinal' : 'título ou vice'} neste formato`}
            </span>
          </span>

          <a
            href={'#hof-titulos'}
            className={
              'inline-flex min-h-11 items-center gap-1.5 font-semibold text-[13px] text-accent hover:underline'
            }
          >
            {'Ver ranking de títulos'}
            <ChevronRightIcon className={'size-3.5'} />
          </a>
        </div>
      </div>

      {champions[0] && <CurrentChampionPanel edition={champions[0]} />}
    </section>
  );
};
