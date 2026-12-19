const MAX_ROLE_LEVEL = 3;

type RoleStarsProps = {
  level: number;
};

export const RoleStars = ({ level }: RoleStarsProps) => (
  <span
    role={'img'}
    aria-label={`Nível ${level} de ${MAX_ROLE_LEVEL}`}
    className={'shrink-0 text-[13px] tracking-[1px]'}
  >
    <span className={'text-value'}>{'★'.repeat(level)}</span>
    <span className={'text-border-strong'}>
      {'★'.repeat(Math.max(MAX_ROLE_LEVEL - level, 0))}
    </span>
  </span>
);
