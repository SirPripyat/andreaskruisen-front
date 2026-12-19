type KnockoutStandingProps = {
  phaseName: string;
};

export const KnockoutStanding = ({ phaseName }: KnockoutStandingProps) => {
  return (
    <div className={'flex flex-col gap-1'}>
      <span className={'text-muted-foreground text-xs'}>{'Mata-mata'}</span>
      <span
        className={
          'font-black font-display text-[40px] text-accent uppercase leading-[0.9] md:text-[48px]'
        }
      >
        {phaseName}
      </span>
    </div>
  );
};
