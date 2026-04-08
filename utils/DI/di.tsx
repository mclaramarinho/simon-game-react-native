import { createContext, ReactNode } from "react";
import { dependencies, TDependencies } from "./registry";


export const DIContext = createContext<TDependencies>(dependencies);

export const DIProvider = ({ children }: { children: ReactNode }) => (
  <DIContext.Provider value={dependencies}>{children}</DIContext.Provider>
);

