import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface RefetchContextType {
  dashboardKey: number;
  refetchDashboard: () => void;
}

const RefetchContext = createContext<RefetchContextType>({
  dashboardKey: 0,
  refetchDashboard: () => {},
});

export function RefetchProvider({ children }: { children: ReactNode }) {
  const [dashboardKey, setDashboardKey] = useState(0);
  const refetchDashboard = useCallback(() => setDashboardKey((k) => k + 1), []);

  return (
    <RefetchContext.Provider value={{ dashboardKey, refetchDashboard }}>
      {children}
    </RefetchContext.Provider>
  );
}

export function useRefetch() {
  return useContext(RefetchContext);
}
