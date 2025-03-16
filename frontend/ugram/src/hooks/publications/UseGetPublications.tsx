import { host, publications, feed } from "@/api/endpoints.ts";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function fetchPublications(pageParam: number, limit: number): Promise<{ data: PublicationSchema[]; nextPage: number | null }> {
  const response = await fetch(`${host}/${publications}/${feed}?page=${pageParam}&limit=${limit}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching publications");
  }
  try {
    const data = await response.json();
    return {
      data,
      nextPage: data.length < limit ? null : pageParam + 1,
    };
  } catch {
    throw new Error("Failed to parse publication data");
  }
}

function useGetPublications(page: number = 0, limit: number = 20) {
  return useInfiniteQuery({
    queryKey: [getPublicationsQueryKey, page],
    queryFn: ({ pageParam = page }) => fetchPublications(pageParam, limit),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

export { useGetPublications };
