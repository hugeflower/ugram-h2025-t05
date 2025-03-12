import { createContext, useContext, useState, ReactNode } from "react";

interface UserContextType {
  userId: string | null;
  setUserId: (id: string | null) => void;
  authenticated: boolean;
  setAuthenticated: (authenticated: boolean) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const UserProvider = ({ children }: { children: ReactNode }) => {
  const [userId, setUserId] = useState<string | null>(localStorage.getItem("userAuthenticated"));
  const [authenticated, setAuthenticated] = useState<boolean>(!!localStorage.getItem("userAuthenticated"));

  return <UserContext.Provider value={{ userId, setUserId, authenticated, setAuthenticated }}>{children}</UserContext.Provider>;
};

function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("error while reading UserContext");
  }
  return context;
}

export { UserProvider, useUser };
