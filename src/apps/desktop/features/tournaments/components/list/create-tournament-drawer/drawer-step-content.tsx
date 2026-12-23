import type { useCreateTournamentForm } from '@/shared/features/tournaments';
import { RosterStep } from './roster-step';
import { RulesStep } from './rules-step';
import { SetupStep } from './setup-step';

type DrawerStepContentProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

export const DrawerStepContent = ({ wizard }: DrawerStepContentProps) => {
  if (wizard.currentStep === 'setup') return <SetupStep wizard={wizard} />;
  if (wizard.currentStep === 'rules') return <RulesStep wizard={wizard} />;
  return <RosterStep wizard={wizard} />;
};
