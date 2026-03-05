import React, { PropsWithChildren } from 'react';
import { NotifeeProvider } from './NotifeeProvider';
import { QueryProvider } from './QueryProvider';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryProvider>
      <NotifeeProvider>{children}</NotifeeProvider>
    </QueryProvider>
  );
}
