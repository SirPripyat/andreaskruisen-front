import { useParams } from 'react-router';
import { cn } from '@/lib';
import {
  useQualificationZones,
  useTournament,
  useTournamentSituation,
} from '../hooks';
import { GroupStandingsTable } from './group-standings-table';

const GROUP_PHASE_ORDER = 1;

export const TournamentGroupStandings = () => {
  const { id } = useParams<{ id: string }>();
  const { data: tournament } = useTournament(id);
  // Liga não tem grupos de fato — é uma única tabela, sem zona de
  // classificação pra uma fase eliminatória que não existe.
  const isLeague = tournament?.format === 'LEAGUE';
  // CHAMPIONS também é uma tabela única (grupo "A" com os 24), mas com
  // três faixas: 1º–4º direto às quartas, 5º–12º playoff, 13º–24º fora.
  const isChampions = tournament?.format === 'CHAMPIONS';
  const isSingleTable = isLeague || isChampions;

  const { data: groupSituation } = useTournamentSituation(id, {
    round: GROUP_PHASE_ORDER,
  });

  // Enquanto o mata-mata não existe ainda, byeTeamIds fica vazio e a zona
  // de classificação é só verde (exceto o corte fixo do CHAMPIONS).
  const { qualifyCount, directCount, byeTeamIds } = useQualificationZones(id);

  const entries = Object.entries(groupSituation?.groups ?? {}).sort(
    ([a], [b]) => a.localeCompare(b),
  );

  if (entries.length === 0) {
    return (
      <p className="text-center text-muted-foreground text-sm">
        {isSingleTable
          ? 'Nenhum jogo gerado ainda.'
          : 'Nenhuma fase de grupos ativa neste torneio.'}
      </p>
    );
  }

  return (
    <div className={'flex flex-col gap-4'}>
      <div className={'flex flex-wrap items-center justify-between gap-2'}>
        <span className={'font-medium text-muted-foreground text-xs uppercase'}>
          {isLeague && 'Classificação'}
          {isChampions && 'Classificação · fase de liga'}
          {!isSingleTable && 'Classificação final · fase de grupos'}
        </span>

        {!isLeague && qualifyCount !== null && (
          <div
            className={
              'flex items-center gap-3 text-[11px] text-muted-foreground'
            }
          >
            <span className={'flex items-center gap-1.5'}>
              <span className={'size-1.5 shrink-0 rounded-full bg-info'} />
              {isChampions ? 'Direto às quartas' : 'Bye — avança direto'}
            </span>
            <span className={'flex items-center gap-1.5'}>
              <span className={'size-1.5 shrink-0 rounded-full bg-success'} />
              {isChampions ? 'Playoff' : 'Classificado'}
            </span>
          </div>
        )}
      </div>

      <div className={'grid gap-4 md:grid-cols-2'}>
        {entries.map(([groupLabel, standings]) => (
          <div
            key={groupLabel}
            className={cn(
              'w-full overflow-hidden rounded-xl border bg-card',
              isSingleTable && 'md:col-span-2',
            )}
          >
            {!isSingleTable && (
              <div
                className={
                  'flex items-center gap-2 border-b bg-muted/40 px-4 py-3'
                }
              >
                <span className={'font-display font-bold text-base uppercase'}>
                  Grupo {groupLabel}
                </span>
              </div>
            )}
            <div className={'overflow-x-auto px-4 py-2'}>
              <GroupStandingsTable
                standings={standings}
                qualifyCount={qualifyCount}
                byeTeamIds={byeTeamIds}
                directCount={directCount}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
