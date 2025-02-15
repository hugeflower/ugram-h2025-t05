import { UpdateUserSchema } from "@/api/schemas/users/userSchema.ts";
import { host, users } from "@/api/endpoints.ts";
import { useMutation } from "@tanstack/react-query";
interface Props {
  userId: string;
  body: UpdateUserSchema;
}

async function updateUser({ userId, body }: Props): Promise<void> {
  const response = await fetch(`${host}/${users}/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("An error occurred while updating the user");
  }
}

function useUpdateUser() {
  return useMutation({
    mutationFn: (props: Props) => updateUser(props),
    onError: (error) => {
      console.log("do something with the error", error); // alert success
    },
    onSuccess: () => {
      console.log("do something with the success"); // alert error
    },
  });
}

export { useUpdateUser };
