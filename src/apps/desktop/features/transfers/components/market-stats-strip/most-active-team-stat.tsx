import { countLabel, type MostActiveTeam } from '../../utils';
import { StatCell } from './stat-cell';

type MostActiveTeamStatProps = {
  mostActive: MostActiveTeam | null;
};

export const MostActiveTeamStat = ({ mostActive }: MostActiveTeamStatProps) => (
  <StatCell
    label={'Time mais ativo'}
    value={mostActive?.team.name ?? '—'}
    sub={
      mostActive ? (
        <>
          <span className={'font-semibold text-foreground'}>
            {countLabel(mostActive.trades, 'troca', 'trocas')}
          </span>
          {` · ${countLabel(mostActive.arrivals, 'entrada', 'entradas')}, ${countLabel(mostActive.departures, 'saída', 'saídas')}`}
        </>
      ) : (
        'nenhuma troca ainda'
      )
    }
  />
);
