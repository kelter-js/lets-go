import {
  createContext,
  type PropsWithChildren,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from "react";

interface AppContextData {
  isMenuOpen: boolean;
  toggleMenu: VoidFunction;
}

export const AppContext = createContext<AppContextData>({} as AppContextData);

export const useApp = () => useContext(AppContext);

export const AppContextProvider = ({
  children,
}: PropsWithChildren<{}>): ReactNode => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((state) => !state);

  const value = useMemo(() => ({ isMenuOpen, toggleMenu }), [isMenuOpen]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
