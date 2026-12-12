'use client';

import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import { cn } from 'cn';
import type * as React from 'react';
import { Button } from '@/components/ui/button';

const AlertDialog = <Payload,>({
  ...props
}: AlertDialogPrimitive.Root.Props<Payload>) => {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
};

// Handle pra abrir/fechar o dialog de fora sem state: `handle.open(null)`,
// `handle.openWithPayload(data)`, `handle.close()`.
const createAlertDialogHandle = <Payload = void>() =>
  AlertDialogPrimitive.createHandle<Payload>();

type AlertDialogHandle<Payload = void> = AlertDialogPrimitive.Handle<Payload>;

const AlertDialogTrigger = ({
  ...props
}: AlertDialogPrimitive.Trigger.Props) => {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
};

const AlertDialogPortal = ({ ...props }: AlertDialogPrimitive.Portal.Props) => {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  );
};

const AlertDialogBackdrop = ({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props) => {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-backdrop"
      className={cn(
        'fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0',
        className,
      )}
      {...props}
    />
  );
};

const AlertDialogContent = ({
  className,
  ...props
}: AlertDialogPrimitive.Popup.Props) => {
  return (
    <AlertDialogPortal>
      <AlertDialogBackdrop />
      <AlertDialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <AlertDialogPrimitive.Popup
          data-slot="alert-dialog-content"
          className={cn(
            'w-full max-w-sm rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0',
            className,
          )}
          {...props}
        />
      </AlertDialogPrimitive.Viewport>
    </AlertDialogPortal>
  );
};

const AlertDialogHeader = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn('flex flex-col gap-1.5', className)}
      {...props}
    />
  );
};

const AlertDialogFooter = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        'mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
        className,
      )}
      {...props}
    />
  );
};

const AlertDialogTitle = ({
  className,
  ...props
}: AlertDialogPrimitive.Title.Props) => {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn('text-base font-medium text-foreground', className)}
      {...props}
    />
  );
};

const AlertDialogDescription = ({
  className,
  ...props
}: AlertDialogPrimitive.Description.Props) => {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
};

const AlertDialogAction = ({
  className,
  variant = 'destructive',
  ...props
}: React.ComponentProps<typeof Button>) => {
  return (
    <AlertDialogPrimitive.Close
      render={<Button variant={variant} className={className} {...props} />}
    />
  );
};

const AlertDialogCancel = ({
  className,
  variant = 'outline',
  ...props
}: React.ComponentProps<typeof Button>) => {
  return (
    <AlertDialogPrimitive.Close
      render={<Button variant={variant} className={className} {...props} />}
    />
  );
};

export type { AlertDialogHandle };
export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  createAlertDialogHandle,
};
