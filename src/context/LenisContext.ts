import { createContext, useContext } from 'react';
import type Lenis from 'lenis';

export interface LenisContextType {
  getLenis: () => Lenis | null;
  scrollTo: (
    target: string | HTMLElement | number,
    options?: { offset?: number; duration?: number; immediate?: boolean }
  ) => void;
}

export const LenisContext = createContext<LenisContextType>({
  getLenis: () => null,
  scrollTo: () => {},
});

export const useLenisScroll = () => useContext(LenisContext);
