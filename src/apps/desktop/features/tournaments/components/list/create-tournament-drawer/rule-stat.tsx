type RuleStatProps = {
  label: string;
  value: number;
};

export const RuleStat = ({ label, value }: RuleStatProps) => (
  <div
    className={
      'flex flex-col gap-1.5 rounded-xl border bg-background/50 px-4 py-3.5'
    }
  >
    <span
      className={
        'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
      }
    >
      {label}
    </span>
    <span
      className={
        'font-display font-extrabold text-4xl tabular-nums uppercase leading-[0.95]'
      }
    >
      {value}
    </span>
  </div>
);
