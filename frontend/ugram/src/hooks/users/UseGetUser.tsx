import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { host, users } from "@/api/endpoints.ts";
import { useQuery } from "@tanstack/react-query";
import { getUserQueryKey } from "@/hooks/users/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function fetchUser(userId: string): Promise<UserSchema> {
  const response = await fetch(`${host}/${users}/${userId}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching user");
  }
  try {
    return await response.json();
  } catch {
    throw new Error("Failed to parse user data");
  }
}

function useGetUser(userId: string) {
  return useQuery({
    queryKey: [getUserQueryKey, userId], // invalidates user data when userId changes
    queryFn: () => fetchUser(userId),
    enabled: !!userId, // Ensures the query only runs when userId is valid
  });
}

export { useGetUser };
