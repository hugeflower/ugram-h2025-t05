import { UpdateUserInput } from "@/api/schemas/users/userSchema.ts";
import { host, users } from "@/api/endpoints.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useUser } from "@/contexts/UserContext.tsx";
import { getUserQueryKey } from "@/hooks/users/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";
interface Props {
  body: UpdateUserInput;
}

function useUpdateUser() {
  const { userId } = useUser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (props: Props) => updateUser(props),
    onError: (error) => {
      console.log("do something with the error", error); // alert success
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getUserQueryKey] });
    },
  });

  async function updateUser({ body }: Props): Promise<void> {
    const response = await fetch(`${host}/${users}/${userId ?? ""}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: createBearerToken(),
      },
      body: JSON.stringify(body),
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error("An error occurred while updating the user");
    }
  }
}

export { useUpdateUser };
