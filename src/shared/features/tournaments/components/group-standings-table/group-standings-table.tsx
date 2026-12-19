import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import { useMe } from '@/features/auth';
import type { StandingWithOwner } from '@/features/season/tournaments';
import { useIsMobile } from '@/hooks';
import { cn } from '@/lib';
import { TeamChip } from '../team-chip/team-chip';
import { GoalDiffCell } from './goal-diff-cell';
import { GroupStandingsMobileList } from './group-standings-mobile-list';
import { LastResultsCell } from './last-results-cell';

type GroupStandingsTableProps = {
  standings: StandingWithOwner[];
  // Quantos primeiros colocados são marcados como classificados — null =
  // sem zona de classificação (ver TournamentGroupStandings).
  qualifyCount: number | null;
  // Times classificados que já têm bye garantido na 1ª rodada do mata-mata
  // (ver useQualificationZones) — marcados com uma cor diferente do resto
  // da zona de classificação.
  byeTeamIds: Set<string>;
  // Quantos primeiros colocados avançam direto sem jogar (CHAMPIONS: 1º–4º
  // direto às quartas) — mesma cor do bye. null = sem corte fixo.
  directCount?: number | null;
};

export const GroupStandingsTable = ({
  standings,
  qualifyCount,
  byeTeamIds,
  directCount = null,
}: GroupStandingsTableProps) => {
  const { data: me } = useMe();
  const isMobile = useIsMobile();

  if (standings.length === 0)
    return (
      <p className="p-4 text-muted-foreground text-sm">
        Nenhum time de usuário neste grupo.
      </p>
    );

  if (isMobile)
    return (
      <GroupStandingsMobileList
        standings={standings}
        qualifyCount={qualifyCount}
        byeTeamIds={byeTeamIds}
        directCount={directCount}
      />
    );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-8">#</TableHead>
          <TableHead>Time</TableHead>
          <TableHead className="text-right">P</TableHead>
          <TableHead className="text-right">J</TableHead>
          <TableHead className="text-right">V</TableHead>
          <TableHead className="text-right">E</TableHead>
          <TableHead className="text-right">D</TableHead>
          <TableHead className="text-right">GP</TableHead>
          <TableHead className="text-right">GC</TableHead>
          <TableHead className="text-right">SG</TableHead>
          <TableHead className="text-right">%</TableHead>
          <TableHead className="text-right" />
        </TableRow>
      </TableHeader>

      <TableBody>
        {standings.map((standing, index) => (
          <TableRow
            key={standing.teamId}
            className={cn(
              standing.teamId === me?.teamId && 'bg-accent-surface',
            )}
          >
            <TableCell className="relative pl-3 text-muted-foreground font-medium">
              {qualifyCount !== null && index < qualifyCount && (
                <span
                  className={cn(
                    'absolute inset-y-1 left-0 w-1 rounded-full',
                    byeTeamIds.has(standing.teamId) ||
                      (directCount !== null && index < directCount)
                      ? 'bg-info'
                      : 'bg-success',
                  )}
                />
              )}
              {standing.position}
            </TableCell>

            <TableCell>
              <TeamChip
                teamId={standing.teamId}
                name={standing.teamName}
                crestUrl={standing.teamCrestUrl}
                owner={standing.owner}
              />
            </TableCell>

            <TableCell className="text-right font-semibold tabular-nums">
              {standing.points}
            </TableCell>

            <TableCell className="text-right tabular-nums">
              {standing.played}
            </TableCell>

            <TableCell className="text-right tabular-nums">
              {standing.wins}
            </TableCell>

            <TableCell className="text-right tabular-nums">
              {standing.draws}
            </TableCell>

            <TableCell className="text-right tabular-nums">
              {standing.losses}
            </TableCell>

            <TableCell className="text-right tabular-nums">
              {standing.goalsFor}
            </TableCell>

            <TableCell className="text-right tabular-nums">
              {standing.goalsAgainst}
            </TableCell>

            <GoalDiffCell value={standing.goalDifference} />

            <TableCell className={'text-right tabular-nums'}>
              {Math.round(standing.winPercentage)}
            </TableCell>

            <LastResultsCell standing={standing} />
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
