import { useMutation } from "@tanstack/react-query";
import { host, users } from "@/api/endpoints.ts";
import { routes } from "@/router/routes.ts";
import { useNavigate } from "react-router";
import { useUser } from "@/contexts/UserContext.tsx";
import { createBearerToken } from "@/api/TokenUtils.ts";

function useDeleteUser() {
  const navigate = useNavigate();
  const { setUserId, setAuthenticated } = useUser();

  return useMutation({
    mutationFn: () => deleteUser(),
    onError: (error) => {
      console.log("An ERROR occur while deleting the user account.", error); // alert success
    },
    onSuccess: () => {
      setUserId(null);
      setAuthenticated(false);
      localStorage.removeItem("userAuthenticated");
      localStorage.removeItem("idToken");
      navigate(routes.login.path);
    },
  });

  async function deleteUser(): Promise<void> {
    const response = await fetch(`${host}/${users}`, {
      method: "DELETE",
      headers: {
        Authorization: createBearerToken(),
      },
    });
    if (!response.ok) {
      throw new Error("An ERROR occur while deleting the user account.");
    }
  }
}

export { useDeleteUser };
