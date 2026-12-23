import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { TeamCrest } from '@/components';
import {
  type MatchDetail,
  useTournamentGroup,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { useQualificationZones } from '@/shared/features/tournaments';
import {
  formatGoalDifference,
  getLiveStandings,
  getSavedScore,
} from '../../../utils';

const GROUP_STAGE_PHASE_NAME = 'Fase de grupos';

type LiveStandingsCardProps = {
  tournamentId: string;
  match: MatchDetail;
  // Placar do rascunho (quantidade de gols em cada lado).
  homeGoals: number;
  awayGoals: number;
  readOnly: boolean;
};

// Classificação do grupo ao lado do placar. Editando, já considera o
// rascunho ("Prévia"); sem gols numa partida não disputada, mostra a
// tabela antes do jogo. Nada é salvo até o submit.
export const LiveStandingsCard = ({
  tournamentId,
  match,
  homeGoals,
  awayGoals,
  readOnly,
}: LiveStandingsCardProps) => {
  const { data: situation } = useTournamentGroup(
    tournamentId,
    match.groupLabel ?? undefined,
  );
  const { qualifyCount } = useQualificationZones(tournamentId);

  if (match.phaseType !== 'GROUP' || !match.groupLabel || !match.awayTeam)
    return null;
  if (!situation) return null;

  const savedGoals = match.playedAt ? getSavedScore(match) : null;
  const showPreview =
    !readOnly && (!!match.playedAt || homeGoals + awayGoals > 0);
  const rows = readOnly
    ? situation.standings.map((row) => ({ ...row, movement: null }))
    : getLiveStandings({
        standings: situation.standings,
        homeTeamId: match.homeTeam.id,
        awayTeamId: match.awayTeam.id,
        savedScore: savedGoals,
        draftScore: showPreview ? { home: homeGoals, away: awayGoals } : null,
      });
  const matchTeamIds = new Set([match.homeTeam.id, match.awayTeam.id]);
  const title =
    !match.phaseName || match.phaseName === GROUP_STAGE_PHASE_NAME
      ? `Grupo ${match.groupLabel}`
      : match.phaseName;

  return (
    <section
      aria-labelledby={'standings-title'}
      className={'flex flex-col gap-3.5'}
    >
      <div className={'flex items-center justify-between'}>
        <h2
          id={'standings-title'}
          className={
            'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
          }
        >
          {readOnly ? 'Classificação do grupo' : 'Classificação ao vivo'}
        </h2>
        {!readOnly && (
          <span
            className={cn(
              'flex h-5.5 items-center gap-1.5 rounded-full px-2.5 font-semibold text-[11px]',
              showPreview
                ? 'bg-accent-surface text-accent'
                : 'bg-surface-raised text-muted-foreground',
            )}
          >
            {showPreview && (
              <span
                aria-hidden={'true'}
                className={'size-1.5 rounded-full bg-accent'}
              />
            )}
            {showPreview ? 'Prévia' : 'Antes do jogo'}
          </span>
        )}
      </div>

      <div className={'overflow-hidden rounded-[18px] border bg-background/50'}>
        <div
          className={'flex items-baseline justify-between px-3 pt-3.5 pb-2.5'}
        >
          <span
            className={
              'font-display font-extrabold text-[22px] uppercase leading-[0.95]'
            }
          >
            {title}
          </span>
          {qualifyCount && (
            <span className={'font-mono text-[11px] text-muted-foreground'}>
              {`${qualifyCount} classificam`}
            </span>
          )}
        </div>
        <table className={'w-full border-collapse text-[13px]'}>
          <thead>
            <tr
              className={
                'h-7.5 border-t font-mono text-[10px] text-muted-foreground tracking-[0.08em]'
              }
            >
              <th scope={'col'} className={'w-8 pl-3 text-left font-normal'}>
                {'#'}
              </th>
              <th scope={'col'} className={'text-left font-normal'}>
                {'TIME'}
              </th>
              <th scope={'col'} className={'w-7 text-right font-normal'}>
                <abbr title={'Jogos'} className={'no-underline'}>
                  {'J'}
                </abbr>
              </th>
              <th scope={'col'} className={'w-9 text-right font-normal'}>
                <abbr title={'Saldo de gols'} className={'no-underline'}>
                  {'SG'}
                </abbr>
              </th>
              <th scope={'col'} className={'w-8 text-right font-normal'}>
                <abbr title={'Pontos'} className={'no-underline'}>
                  {'P'}
                </abbr>
              </th>
              <th scope={'col'} className={'w-7 pr-2'}>
                <span className={'sr-only'}>{'Movimento'}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const qualifies = !!qualifyCount && row.position <= qualifyCount;
              return (
                <tr
                  key={row.teamId}
                  className={cn('h-10.5 border-t', qualifies && 'bg-accent/8')}
                >
                  <td
                    className={cn(
                      'pl-3 font-mono',
                      qualifies
                        ? 'font-semibold text-accent'
                        : 'text-muted-foreground',
                    )}
                  >
                    {row.position}
                  </td>
                  <td className={'max-w-0'}>
                    <span className={'flex min-w-0 items-center gap-2'}>
                      <TeamCrest
                        size={'xs'}
                        crestUrl={row.teamCrestUrl}
                        name={row.teamName}
                        className={'size-5'}
                      />
                      <span
                        className={cn(
                          'truncate',
                          matchTeamIds.has(row.teamId) && 'font-semibold',
                        )}
                      >
                        {row.teamName}
                      </span>
                    </span>
                  </td>
                  <td className={'text-right font-mono'}>{row.played}</td>
                  <td className={'text-right font-mono'}>
                    {formatGoalDifference(row.goalDifference)}
                  </td>
                  <td className={'text-right font-mono font-semibold'}>
                    {row.points}
                  </td>
                  <td className={'pr-2 text-right'}>
                    {row.movement === 'up' && (
                      <ChevronUpIcon
                        role={'img'}
                        aria-label={'Subiu'}
                        className={'ml-auto size-3.5 text-success'}
                      />
                    )}
                    {row.movement === 'down' && (
                      <ChevronDownIcon
                        role={'img'}
                        aria-label={'Caiu'}
                        className={'ml-auto size-3.5 text-accent'}
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!readOnly && (
        <p className={'text-muted-foreground text-xs leading-normal'}>
          {showPreview ? (
            <>
              {
                'A tabela já considera o placar acima. Nada é salvo até você clicar em '
              }
              <span className={'font-semibold text-foreground'}>
                {'Salvar placar'}
              </span>
              {'.'}
            </>
          ) : (
            'Assim que você adicionar um gol, a tabela passa a mostrar como o grupo fica com esse placar.'
          )}
        </p>
      )}
    </section>
  );
};
