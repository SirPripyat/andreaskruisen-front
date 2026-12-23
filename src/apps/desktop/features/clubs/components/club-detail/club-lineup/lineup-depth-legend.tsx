// Legenda da marca IMP nos reservas do campo.
export const LineupDepthLegend = () => (
  <div className={'flex flex-wrap gap-4.5 text-muted-foreground text-xs'}>
    <span className={'inline-flex items-center gap-1.5'}>
      <span className={'font-mono font-semibold text-[10px] text-warning'}>
        {'IMP'}
      </span>
      {'Improvisado (posição fora das cadastradas)'}
    </span>
  </div>
);
