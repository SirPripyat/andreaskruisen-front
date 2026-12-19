import { createContext, type ReactNode, use } from 'react';

type PageHeaderContextValue = {
  hideTitle: boolean;
};

export const PageHeaderContext = createContext<PageHeaderContextValue>({
  hideTitle: false,
});

type PageHeaderProps = {
  title: string;
  description?: ReactNode;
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
    <header className={'flex flex-wrap items-end justify-between gap-4'}>
      <div className={'flex flex-col gap-2'}>
        <span
          className={
            'min-h-4 font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
          }
        >
          {description}
        </span>
        <h1
          className={
            'font-black font-display text-[56px] uppercase leading-[0.9]'
          }
        >
          {title}
        </h1>
      </div>

      {actions}
    </header>
  );
};
