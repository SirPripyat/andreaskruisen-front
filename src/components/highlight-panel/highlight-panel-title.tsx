import type { ReactNode } from 'react';

type HighlightPanelTitleProps = {
  children: ReactNode;
};

export const HighlightPanelTitle = ({ children }: HighlightPanelTitleProps) => (
  <span className={'font-display font-extrabold text-2xl uppercase'}>
    {children}
  </span>
);
