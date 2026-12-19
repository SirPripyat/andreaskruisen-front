import { CheckCircle2Icon, ClockIcon, TrophyIcon } from 'lucide-react';

type PhaseStatusIconProps = {
  decisive: boolean;
  allPlayed: boolean;
};

export const PhaseStatusIcon = ({
  decisive,
  allPlayed,
}: PhaseStatusIconProps) => {
  if (!allPlayed) return <ClockIcon className={'size-4 shrink-0'} />;

  if (decisive) return <TrophyIcon className={'size-4 shrink-0 text-value'} />;

  return <CheckCircle2Icon className={'size-4 shrink-0 text-accent'} />;
};
