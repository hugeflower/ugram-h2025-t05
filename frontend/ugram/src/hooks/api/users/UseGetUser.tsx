import { useEffect, useState } from "react";
import { getUserUrl } from "./endpoints";

export const useGetUser = (userId: string) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = () => {
    setIsLoading(true);
    setError(null);

    fetch(`${import.meta.env.VITE_API_BASE_URL}${getUserUrl}?ID=${userId}`)
      .then((response) => {
        if (!response.ok) {
          setError(`Erreur ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setUser(data);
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
