'use client';

import { createContext, useContext } from 'react';
import { ProposalProvider } from '@/contexts/ProposalContext';
import { useAutoSave, SaveStatus } from '@/hooks/useAutoSave';
import Header from '@/components/layout/Header';

interface AutoSaveContextType {
  saveStatus: SaveStatus;
  saveNow: () => void;
}

const AutoSaveContext = createContext<AutoSaveContextType>({
  saveStatus: 'idle',
  saveNow: () => {},
});

export function useAutoSaveContext() {
  return useContext(AutoSaveContext);
}

function AutoSaveProvider({ children }: { children: React.ReactNode }) {
  const { saveStatus, saveNow } = useAutoSave();
  return (
    <AutoSaveContext.Provider value={{ saveStatus, saveNow }}>
      {children}
    </AutoSaveContext.Provider>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ProposalProvider>
      <AutoSaveProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
        </div>
      </AutoSaveProvider>
    </ProposalProvider>
  );
}
