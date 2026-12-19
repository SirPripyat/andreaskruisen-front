import { useMatches } from 'react-router';
import { useBreadcrumbStore } from '@/stores';

export type HeaderBack = {
  label: string;
  to: string;
};

type RouteHandle = {
  breadcrumb?: string;
  back?: HeaderBack;
};

export const useHeaderRoute = () => {
  const matches = useMatches();
  const { items } = useBreadcrumbStore();

  const lastMatch = matches[matches.length - 1];
  const handle = [...matches]
    .reverse()
    .map((match) => match.handle as RouteHandle | undefined)
    .find((routeHandle) => routeHandle?.breadcrumb);

  const isHome = lastMatch?.pathname === '/';
  const isDetail = Object.keys(lastMatch?.params ?? {}).length > 0;

  const lastItem = items?.[items.length - 1];
  const title = lastItem?.label || handle?.breadcrumb || '';

  const parentItem = items
    ?.slice(0, -1)
    .reverse()
    .find((item) => item.href);
  const back: HeaderBack | undefined = parentItem?.href
    ? { label: parentItem.label, to: parentItem.href }
    : handle?.back;

  return { title, isHome, isDetail, back };
};
