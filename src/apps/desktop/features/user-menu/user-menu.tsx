import { LogOutIcon, UserIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui';
import { type Me, useLogout } from '@/features/auth';
import { USER_ROLE, UserAvatar } from '@/shared/features/user-menu';

type UserMenuProps = {
  user: Omit<Me, 'id'>;
};

export const UserMenu = ({ user }: UserMenuProps) => {
  const { mutate: logout, isPending } = useLogout();

  const handleLogout = () => logout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={'ghost'}
            size={'icon'}
            className={'rounded-full p-0'}
          />
        }
      >
        <UserAvatar name={user.name} />
      </DropdownMenuTrigger>
      <DropdownMenuContent className={'w-56'} align={'end'} sideOffset={4}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className={'p-0 font-normal'}>
            <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <UserAvatar name={user.name} />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs capitalize">
                  {USER_ROLE[user.role]}
                </span>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link to={'/profile'} />}>
            <UserIcon />
            Meu perfil
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} disabled={isPending}>
          <LogOutIcon />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
