import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { host, users } from "@/api/endpoints.ts";
import { useQuery } from "@tanstack/react-query";
import { getUsersQueryKey } from "@/hooks/users/queryKeys.ts";

async function fetchUsers(
  page?: number,
  limit?: number,
): Promise<Array<UserSchema>> {
  const defaultPage = 0;
  const defaultLimit = 20;
  const response = await fetch(
    `${host}/${users}?page=${page ?? defaultPage}&limit=${limit ?? defaultLimit}`,
  );
  if (!response.ok) {
    throw new Error("An error occurred while fetching users");
  }
  try {
    return await response.json();
  } catch {
    throw new Error("Failed to parse users data");
  }
}

function useGetUsers(page?: number, limit?: number) {
  return useQuery({
    queryKey: [getUsersQueryKey, page, limit],
    queryFn: () => fetchUsers(page, limit),
  });
}

export { useGetUsers };
