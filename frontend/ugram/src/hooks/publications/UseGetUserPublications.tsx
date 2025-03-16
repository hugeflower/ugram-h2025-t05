import { useInfiniteQuery } from "@tanstack/react-query";
import { host, publications } from "@/api/endpoints.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function fetchUserPublications(userId: string, pageParam: number, limit: number): Promise<{ data: PublicationSchema[]; nextPage: number | null }> {
  const response = await fetch(`${host}/${publications}?userId=${userId}&page=${pageParam}&limit=${limit}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching user's publications");
  }
  try {
    const data = await response.json();
    return {
      data,
      nextPage: data.length < limit ? null : pageParam + 1,
    };
  } catch {
    throw new Error("Failed to parse user's publication data");
  }
}

function useGetUserPublications(userId: string, page: number = 0, limit: number = 20) {
  return useInfiniteQuery({
    queryKey: [getUserPublicationsQueryKey, page, userId],
    queryFn: ({ pageParam = page }) => fetchUserPublications(userId, pageParam, limit),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

export { useGetUserPublications };
