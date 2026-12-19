type StandingsEmptyStateProps = {
  isSingleTable: boolean;
};

export const StandingsEmptyState = ({
  isSingleTable,
}: StandingsEmptyStateProps) => (
  <p
    className={
      'rounded-2xl border border-border-strong border-dashed p-7 text-center text-muted-foreground text-sm'
    }
  >
    {isSingleTable
      ? 'Nenhum jogo gerado ainda.'
      : 'Nenhuma fase de grupos ativa ainda. As tabelas aparecem quando os grupos forem sorteados.'}
  </p>
);
