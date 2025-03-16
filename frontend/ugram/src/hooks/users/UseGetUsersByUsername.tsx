import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { host, searchByUsername, users } from "@/api/endpoints.ts";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getUsersQueryKey } from "@/hooks/users/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function fetchUsers(username: string, pageParam: number, limit: number): Promise<{ data: UserSchema[]; nextPage: number | null }> {
  const defaultPage = 0;
  const defaultLimit = 20;
  const response = await fetch(`${host}/${users}/${searchByUsername}?username=${username}&page=${pageParam ?? defaultPage}&limit=${limit ?? defaultLimit}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching users by username");
  }
  try {
    const data = await response.json();
    return {
      data,
      nextPage: data.length < limit ? null : pageParam + 1,
    };
  } catch {
    throw new Error("Failed to parse users data");
  }
}

function useGetUsersByUsername(username: string, page: number, limit: number) {
  return useInfiniteQuery({
    queryKey: [getUsersQueryKey, page, limit],
    queryFn: ({ pageParam = page }) => fetchUsers(username, pageParam, limit),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

export { useGetUsersByUsername };
