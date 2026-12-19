import { FlagIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';
import { FinishTournamentDialog } from '@/shared/features/tournaments';

type FinishTournamentButtonProps = {
  tournamentId: string;
  disabled: boolean;
};

export const FinishTournamentButton = ({
  tournamentId,
  disabled,
}: FinishTournamentButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type={'button'}
        disabled={disabled}
        onClick={() => setOpen(true)}
        className={cn(
          'h-10 px-3.5',
          !disabled && 'bg-value text-accent-foreground hover:bg-value/90',
        )}
      >
        <FlagIcon />
        {'Finalizar torneio'}
      </Button>

      <FinishTournamentDialog
        tournamentId={tournamentId}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
};
