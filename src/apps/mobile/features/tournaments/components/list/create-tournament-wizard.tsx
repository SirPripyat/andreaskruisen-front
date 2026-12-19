import { WizardSheet } from '@/apps/mobile/components';
import {
  CreateTournamentWizardContent,
  type CreateTournamentWizardProps,
} from './create-tournament-wizard-content';

export const CreateTournamentWizard = ({
  handle,
}: CreateTournamentWizardProps) => (
  <WizardSheet handle={handle}>
    <CreateTournamentWizardContent handle={handle} />
  </WizardSheet>
);
