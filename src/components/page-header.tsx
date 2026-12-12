import { createContext, type ReactNode, use } from 'react';

type PageHeaderContextValue = {
  hideTitle: boolean;
};

export const PageHeaderContext = createContext<PageHeaderContextValue>({
  hideTitle: false,
});

type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
};

export const PageHeader = ({
  title,
  description,
  actions,
}: PageHeaderProps) => {
  const { hideTitle } = use(PageHeaderContext);

  if (hideTitle && !description && !actions) return null;

  return (
    <div className={'flex flex-wrap items-center justify-between gap-4'}>
      <div className={'flex flex-col gap-1'}>
        {!hideTitle && (
          <h1 className={'font-display font-semibold text-2xl'}>{title}</h1>
        )}
        {description && (
          <p className={'max-w-2xl text-sm text-muted-foreground'}>
            {description}
          </p>
        )}
      </div>

      {actions}
    </div>
  );
};
