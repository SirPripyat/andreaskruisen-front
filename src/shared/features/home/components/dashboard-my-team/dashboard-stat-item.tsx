type DashboardStatItemProps = {
  value: number;
  label: string;
};

export const DashboardStatItem = ({ value, label }: DashboardStatItemProps) => {
  return (
    <div className={'flex flex-col-reverse gap-0.5'}>
      <dd className={'font-semibold text-lg md:text-[22px]'}>{value}</dd>
      <dt
        className={'font-mono text-muted-foreground text-[10px] md:text-[11px]'}
      >
        {label}
      </dt>
    </div>
  );
};
