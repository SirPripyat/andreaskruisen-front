import type { PlayerRole } from '@/features/admin/players';
import { EMPTY_CLASS, KICKER_CLASS, sortRolesByLevel } from '../../../utils';
import { RoleStars } from '../role-stars';

type PlayerRolesCardProps = {
  roles: PlayerRole[];
};

export const PlayerRolesCard = ({ roles }: PlayerRolesCardProps) => (
  <div className={'flex flex-col gap-3 rounded-2xl border p-5'}>
    <span className={KICKER_CLASS}>{'Funções'}</span>

    {roles.length === 0 ? (
      <p className={EMPTY_CLASS}>{'Nenhuma função registrada.'}</p>
    ) : (
      <ul className={'flex flex-col gap-2'}>
        {sortRolesByLevel(roles).map((role) => (
          <li
            key={`${role.position}-${role.name}`}
            className={'flex h-9 items-center gap-2.5'}
          >
            <span
              className={
                'inline-flex h-6 min-w-10 items-center justify-center rounded-full bg-muted px-2 font-mono font-semibold text-[11px]'
              }
            >
              {role.position}
            </span>
            <span className={'min-w-0 flex-1 truncate font-semibold text-sm'}>
              {role.name}
            </span>
            <RoleStars level={role.level} />
          </li>
        ))}
      </ul>
    )}
  </div>
);
