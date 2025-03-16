import { host, logout } from "@/api/endpoints.ts";
import { useUser } from "@/contexts/UserContext.tsx";
import { useMutation } from "@tanstack/react-query";
import { routes } from "@/router/routes.ts";
import { useNavigate } from "react-router";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function logoutUser(setUserId: { (id: string | null): void }, setAuthenticated: { (authenticated: boolean): void }) {
  try {
    await fetch(`${host}/${logout}`, {
      method: "POST",
      headers: {
        Authorization: createBearerToken(),
      },
      mode: "no-cors",
    });
    setUserId(null);
    setAuthenticated(false);
    localStorage.removeItem("userAuthenticated");
    localStorage.removeItem("idToken");
  } catch (error) {
    console.error("do something with the error ", error);
  }
}

function useLogoutUser() {
  const navigate = useNavigate();
  const { setUserId, setAuthenticated } = useUser();

  return useMutation({
    mutationFn: () => logoutUser(setUserId, setAuthenticated),
    onError: (error) => {
      throw new Error(error.message); // alert success
    },
    onSuccess: () => {
      navigate(routes.login.path);
    },
  });
}

export { useLogoutUser };
