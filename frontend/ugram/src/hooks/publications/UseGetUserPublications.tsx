import { useQuery } from "@tanstack/react-query";
import { getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { host, publications } from "@/api/endpoints.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";

async function fetchUserPublications(
  userId: string,
  page: number = 0,
  limit: number = 20,
): Promise<PublicationSchema[]> {
  const response = await fetch(
    `${host}/${publications}?userId=${userId}&page=${page}&limit=${limit}`,
  );
  if (!response.ok) {
    throw new Error("An error occurred while fetching user's publications");
  }
  try {
    return await response.json();
  } catch {
    throw new Error("Failed to parse user's publication data");
  }
}

function useGetUserPublications(userId: string, page?: number, limit?: number) {
  return useQuery({
    queryKey: [getUserPublicationsQueryKey, userId, page, limit],
    queryFn: () => fetchUserPublications(userId, page, limit),
  });
}

export { useGetUserPublications };
