import { CheckIcon } from 'lucide-react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { TeamCrest } from '@/components';
import type { SheetHandle } from '@/components/ui';
import { Button } from '@/components/ui';
import type { TeamSummary } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { ALL_TEAMS } from '@/shared/features/tournaments';

type TeamOptionButtonProps = {
  team?: TeamSummary;
  isSelected: boolean;
  onClick: () => void;
};

const TeamOptionButton = ({
  team,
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
    {team && <TeamCrest crestUrl={team.crestUrl} />}
    <span className={'min-w-0 flex-1 truncate'}>
      {team ? team.name : 'Todos os times'}
    </span>
    {isSelected && (
      <CheckIcon aria-hidden={true} className={'size-4.5 text-accent'} />
    )}
  </Button>
);

type TeamFilterSheetProps = {
  // Abre com `handle.open(null)`.
  handle: SheetHandle;
  teams: TeamSummary[];
  value: string;
  onChange: (value: string) => void;
};

export const TeamFilterSheet = ({
  handle,
  teams,
  value,
  onChange,
}: TeamFilterSheetProps) => {
  const select = (teamId: string) => {
    onChange(teamId);
    handle.close();
  };

  return (
    <BottomSheet handle={handle} size={'tall'}>
      <BottomSheetHeader title={'Filtrar por time'} />

      <BottomSheetBody className={'flex flex-col gap-1 py-3'}>
        <TeamOptionButton
          isSelected={value === ALL_TEAMS}
          onClick={() => select(ALL_TEAMS)}
        />
        {teams.map((team) => (
          <TeamOptionButton
            key={team.id}
            team={team}
            isSelected={team.id === value}
            onClick={() => select(team.id)}
          />
        ))}
      </BottomSheetBody>
    </BottomSheet>
  );
};
