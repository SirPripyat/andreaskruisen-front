import { FlagIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui';
import { FinishTournamentDialog } from '@/shared/features/tournaments';

type FinishTournamentButtonProps = {
  tournamentId: string;
};

export const FinishTournamentButton = ({
  tournamentId,
}: FinishTournamentButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type={'button'}
        variant={'outline'}
        size={'lg'}
        className={'h-11 rounded-full'}
        onClick={() => setOpen(true)}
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
