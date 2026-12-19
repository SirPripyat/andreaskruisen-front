type StartersAverageProps = {
  value: number | null;
};

export const StartersAverage = ({ value }: StartersAverageProps) => (
  <div className={'flex items-end gap-3'}>
    <span
      className={
        'font-black font-display text-[80px] leading-[0.8] tabular-nums'
      }
    >
      {value ?? '—'}
    </span>
    <span className={'pb-1 text-muted-foreground text-xs leading-snug'}>
      {'Média geral'}
      <br />
      {'dos titulares'}
    </span>
  </div>
);
