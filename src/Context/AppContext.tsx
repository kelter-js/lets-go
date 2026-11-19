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

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext<AppContextData>({} as AppContextData);

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => useContext(AppContext);

export const AppContextProvider = ({
  children,
}: PropsWithChildren): ReactNode => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((state) => !state);

  const value = useMemo(() => ({ isMenuOpen, toggleMenu }), [isMenuOpen]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
