import { createContext, useContext } from 'react';

export interface LenisContextValue {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | HTMLElement | number, offset?: number) => void;
}

export const LenisContext = createContext<LenisContextValue>({
  stop: () => {},
  start: () => {},
  scrollTo: () => {},
});

export const useLenisControl = () => useContext(LenisContext);
