import { useEffect, useState } from "react";
import { getUserUrl } from "./endpoints";
import { UserModel } from "@/models/users/UserModel.ts";

export const useGetUser = (userId: string) => {
  const [user, setUser] = useState<UserModel | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = () => {
    setIsLoading(true);
    setError(null);

    fetch(`${import.meta.env.VITE_API_BASE_URL}${getUserUrl}?ID=${userId}`)
      .then(async (response) => {
        const userData: UserModel = await response.json();
        setUser(userData);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchUser();
  }, [userId]);

  return { user, isLoading, error };
};
