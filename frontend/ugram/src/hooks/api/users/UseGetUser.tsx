import { useEffect, useState } from "react";
import axios from "axios";
import { getUserUrl } from "./endpoints";

export const useGetUser = (userId: string) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = () => {
    setIsLoading(true);
    setError(null);

    axios
      .get(import.meta.env.BASE_URL + getUserUrl, {
        params: {
          ID: userId,
        },
      })
      .then((response) => {
        setUser(response.data);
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
