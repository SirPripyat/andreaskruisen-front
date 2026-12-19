type PairConnectorProps = {
  topWeight: number;
  bottomWeight: number;
};

export const PairConnector = ({
  topWeight,
  bottomWeight,
}: PairConnectorProps) => {
  const total = topWeight + bottomWeight;

  return (
    <span
      aria-hidden={true}
      className={'absolute -right-3.5 w-px bg-border-strong'}
      style={{
        top: `${(topWeight / 2 / total) * 100}%`,
        bottom: `${(bottomWeight / 2 / total) * 100}%`,
      }}
    />
  );
};
