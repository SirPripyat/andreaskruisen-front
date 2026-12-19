const SHORT_PHASE_NAMES: Record<string, string> = {
  'Oitavas de final': 'Oitavas',
  'Quartas de final': 'Quartas',
  Semifinal: 'Semi',
};

// Rótulo curto pra caber em chips e no stepper de fases.
export const getShortPhaseName = (name: string) =>
  SHORT_PHASE_NAMES[name] ?? name;
