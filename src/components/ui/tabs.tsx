'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import type { ComponentProps } from 'react';

const Tabs = ({ className, ...props }: TabsPrimitive.Root.Props) => {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    />
  );
};

const tabsListVariants = cva(
  'group/tabs-list inline-flex w-fit max-w-full items-center justify-start overflow-x-auto overflow-y-hidden text-muted-foreground',
  {
    variants: {
      variant: {
        default: 'h-9 gap-1 rounded-lg bg-muted p-1',
        line: 'h-auto w-full justify-start gap-4 rounded-none border-b bg-transparent p-0',
        chips:
          'flex h-auto w-auto max-w-none gap-2 rounded-none bg-transparent p-0 pb-0.5 text-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

const TabsList = ({
  className,
  variant = 'default',
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) => {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
};

const TabsTab = ({ className, ...props }: TabsPrimitive.Tab.Props) => {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      className={cn(
        'group/tabs-tab cursor-pointer inline-flex h-7 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors disabled:pointer-events-none disabled:opacity-50 data-active:bg-background data-active:text-accent data-active:shadow-sm',
        'group-data-[variant=line]/tabs-list:h-auto group-data-[variant=line]/tabs-list:flex-none group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:border-b-2 group-data-[variant=line]/tabs-list:px-1 group-data-[variant=line]/tabs-list:pb-3 group-data-[variant=line]/tabs-list:shadow-none group-data-[variant=line]/tabs-list:data-active:border-foreground group-data-[variant=line]/tabs-list:data-active:bg-transparent group-data-[variant=line]/tabs-list:data-active:shadow-none',
        'group-data-[variant=chips]/tabs-list:outline-none group-data-[variant=chips]/tabs-list:focus-visible:ring-3 group-data-[variant=chips]/tabs-list:focus-visible:ring-ring/50 group-data-[variant=chips]/tabs-list:h-10 group-data-[variant=chips]/tabs-list:flex-none group-data-[variant=chips]/tabs-list:gap-2 group-data-[variant=chips]/tabs-list:rounded-full group-data-[variant=chips]/tabs-list:border group-data-[variant=chips]/tabs-list:border-border group-data-[variant=chips]/tabs-list:bg-card group-data-[variant=chips]/tabs-list:px-3.5 group-data-[variant=chips]/tabs-list:font-semibold group-data-[variant=chips]/tabs-list:text-foreground group-data-[variant=chips]/tabs-list:active:scale-95 group-data-[variant=chips]/tabs-list:hover:border-border-strong group-data-[variant=chips]/tabs-list:hover:bg-muted/40 group-data-[variant=chips]/tabs-list:data-active:border-foreground group-data-[variant=chips]/tabs-list:data-active:bg-foreground group-data-[variant=chips]/tabs-list:data-active:text-background group-data-[variant=chips]/tabs-list:data-active:shadow-none group-data-[variant=chips]/tabs-list:data-active:hover:bg-foreground/90',
        className,
      )}
      {...props}
    />
  );
};

const TabsPanel = ({ className, ...props }: TabsPrimitive.Panel.Props) => {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-panel"
      className={cn('outline-none w-full', className)}
      {...props}
    />
  );
};

// Contador dentro de uma aba (ex.: "Negociações 3"); inverte as cores quando a aba está ativa.
const TabsTabCount = ({ className, ...props }: ComponentProps<'span'>) => (
  <span
    data-slot={'tabs-tab-count'}
    className={cn(
      'inline-grid h-4.5 min-w-4.5 place-items-center rounded-full bg-muted px-1.5 font-mono text-[11px] text-muted-foreground tabular-nums',
      'group-data-active/tabs-tab:bg-background/20 group-data-active/tabs-tab:text-background',
      className,
    )}
    {...props}
  />
);

export { Tabs, TabsList, TabsPanel, TabsTab, TabsTabCount, tabsListVariants };
