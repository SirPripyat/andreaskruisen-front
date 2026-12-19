import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { TeamCrest } from '@/components';
import { Button, createSheetHandle } from '@/components/ui';
import { cn } from '@/lib';
import { ALL_TEAMS } from '../hooks';

type FilterTeam = { id: string; name: string; crestUrl?: string | null };

type MarketTeamFilterSheetProps = {
  teams: FilterTeam[];
  selectedTeam?: FilterTeam;
  onSelect: (teamId: string) => void;
};

const handle = createSheetHandle();

type TeamOptionButtonProps = {
  label: string;
  crestUrl?: string | null;
  isSelected: boolean;
  onClick: () => void;
};

const TeamOptionButton = ({
  label,
  crestUrl,
  isSelected,
  onClick,
}: TeamOptionButtonProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    aria-pressed={isSelected}
    onClick={onClick}
    className={cn(
      'flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left font-medium text-[15px] active:bg-muted',
      isSelected && 'bg-muted/60',
    )}
  >
    {crestUrl !== undefined && <TeamCrest size={'sm'} crestUrl={crestUrl} />}
    <span className={'min-w-0 flex-1 truncate'}>{label}</span>
    {isSelected && (
      <CheckIcon aria-hidden={true} className={'size-4.5 text-accent'} />
    )}
  </Button>
);

// Chip que abre a lista de times num sheet `tall`, no lugar do select.
export const MarketTeamFilterSheet = ({
  teams,
  selectedTeam,
  onSelect,
}: MarketTeamFilterSheetProps) => {
  const select = (teamId: string) => () => {
    onSelect(teamId);
    handle.close();
  };

  return (
    <BottomSheet
      handle={handle}
      size={'tall'}
      trigger={
        <Button
          variant={'unstyled'}
          type={'button'}
          className={cn(
            'inline-flex h-9 min-w-0 items-center gap-1.5 rounded-full border border-dashed pr-2.5 pl-3.5 font-medium text-[13px] active:scale-95',
            selectedTeam
              ? 'border-accent/60 bg-accent-surface text-accent'
              : 'border-border-strong',
          )}
        >
          {selectedTeam && (
            <TeamCrest size={'xs'} crestUrl={selectedTeam.crestUrl} />
          )}
          <span className={'truncate'}>
            {selectedTeam?.name ?? 'Todos os times'}
          </span>
          <ChevronDownIcon
            aria-hidden={true}
            className={'size-4 shrink-0 opacity-70'}
          />
        </Button>
      }
    >
      <BottomSheetHeader title={'Filtrar por time'} />

      <BottomSheetBody className={'flex flex-col gap-1 pb-6'}>
        <TeamOptionButton
          label={'Todos os times'}
          isSelected={!selectedTeam}
          onClick={select(ALL_TEAMS)}
        />
        {teams.map((team) => (
          <TeamOptionButton
            key={team.id}
            label={team.name}
            crestUrl={team.crestUrl ?? null}
            isSelected={team.id === selectedTeam?.id}
            onClick={select(team.id)}
          />
        ))}
      </BottomSheetBody>
    </BottomSheet>
  );
};
