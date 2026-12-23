import type { UseFormRegister, UseFormSetValue } from 'react-hook-form';
import type { MatchDetail } from '@/features/season/tournaments';
import { cn } from '@/lib';
import type {
  MatchGoalRow,
  MatchGoalsFormValues,
} from '@/shared/features/tournaments';
import { PenaltiesField } from './penalties-field';
import { PenaltiesResult } from './penalties-result';
import { ScoreboardScorers } from './scoreboard-scorers';
import { ScoreboardTeam } from './scoreboard-team';

type MatchScoreboardProps = {
  match: MatchDetail;
  homeGoals: number;
  awayGoals: number;
  homeRows: MatchGoalRow[];
  awayRows: MatchGoalRow[];
  readOnly: boolean;
  showPenalties: boolean;
  register: UseFormRegister<MatchGoalsFormValues>;
  setValue: UseFormSetValue<MatchGoalsFormValues>;
  penalties: MatchGoalsFormValues['penalties'];
  penaltiesError?: string;
};

const scoreClassName = (
  goals: number,
  otherGoals: number,
  readOnly: boolean,
) => {
  if (readOnly) return 'text-foreground';
  if (goals + otherGoals === 0) return 'text-muted-foreground/60';
  if (goals > otherGoals) return 'text-accent';
  return 'text-foreground';
};

// Placar em destaque: sobe sozinho conforme os gols são adicionados, com
// os autores embaixo de cada time e os pênaltis colados quando há empate
// no mata-mata.
export const MatchScoreboard = ({
  match,
  homeGoals,
  awayGoals,
  homeRows,
  awayRows,
  readOnly,
  showPenalties,
  register,
  setValue,
  penalties,
  penaltiesError,
}: MatchScoreboardProps) => {
  const hasGoals = homeGoals + awayGoals > 0;

  return (
    <section
      aria-label={'Placar'}
      className={'overflow-hidden rounded-[18px] border bg-background/50'}
    >
      <div className={'flex flex-col gap-4.5 px-6 py-5.5'}>
        <div
          className={
            'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-5'
          }
        >
          <ScoreboardTeam
            team={match.homeTeam}
            sideLabel={'Mandante'}
            align={'left'}
          />
          <div
            className={
              'flex items-center gap-3.5 font-black font-display tabular-nums leading-[0.95]'
            }
          >
            <span
              className={cn(
                'text-[88px]',
                scoreClassName(homeGoals, awayGoals, readOnly),
              )}
            >
              {homeGoals}
            </span>
            <span className={'text-[40px] text-border-strong'}>{':'}</span>
            <span
              className={cn(
                'text-[88px]',
                scoreClassName(awayGoals, homeGoals, readOnly),
              )}
            >
              {awayGoals}
            </span>
          </div>
          {match.awayTeam ? (
            <ScoreboardTeam
              team={match.awayTeam}
              sideLabel={'Visitante'}
              align={'right'}
            />
          ) : (
            <span className={'text-right text-muted-foreground text-sm'}>
              {'Bye'}
            </span>
          )}
        </div>

        {!readOnly && hasGoals && (
          <div
            className={
              'grid grid-cols-2 gap-5 border-t border-dashed pt-3.5 text-[13px]'
            }
          >
            <ScoreboardScorers
              players={match.homeTeam.players}
              rows={homeRows}
              align={'left'}
            />
            <ScoreboardScorers
              players={match.awayTeam?.players ?? []}
              rows={awayRows}
              align={'right'}
            />
          </div>
        )}

        {!readOnly && !hasGoals && (
          <p
            className={
              'border-t border-dashed pt-3.5 text-center text-[13px] text-muted-foreground'
            }
          >
            {'O placar sobe sozinho conforme você adiciona os gols abaixo.'}
          </p>
        )}
      </div>

      {showPenalties && match.awayTeam && (
        <PenaltiesField
          homeTeamName={match.homeTeam.name}
          awayTeamName={match.awayTeam.name}
          register={register}
          setValue={setValue}
          penalties={penalties}
          error={penaltiesError}
        />
      )}

      {readOnly && match.penalties && match.awayTeam && (
        <PenaltiesResult
          penalties={match.penalties}
          homeTeamId={match.homeTeam.id}
          awayTeamId={match.awayTeam.id}
        />
      )}
    </section>
  );
};
