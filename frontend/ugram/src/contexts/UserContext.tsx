import { createContext, useContext, useState, ReactNode } from "react";

interface UserContextType {
  userId: string | null;
  setUserId: (id: string | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const UserProvider = ({
  children,
  defaultUserId,
}: {
  children: ReactNode;
  defaultUserId?: string;
}) => {
  const [userId, setUserId] = useState<string | null>(defaultUserId ?? null);

  return (
    <UserContext.Provider value={{ userId, setUserId }}>
      {children}
    </UserContext.Provider>
  );
};

function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("error while reading UserContext");
  }
  return context;
}

export { UserProvider, useUser };
