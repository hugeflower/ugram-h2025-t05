import { host, publications, feed } from "@/api/endpoints.ts";
import { useQuery } from "@tanstack/react-query";
import { getPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";

async function fetchPublications(
  page?: number,
  limit?: number,
): Promise<PublicationSchema[]> {
  const defaultPage = 0;
  const defaultLimit = 20;
  const response = await fetch(
    `${host}/${publications}/${feed}?page=${page ?? defaultPage}&limit=${limit ?? defaultLimit}`,
  );
  if (!response.ok) {
    throw new Error("An error occurred while fetching publications");
  }
  try {
    return await response.json();
  } catch {
    throw new Error("Failed to parse publication data");
  }
}

function useGetPublications(page?: number, limit?: number) {
  return useQuery({
    queryKey: [getPublicationsQueryKey, page, limit],
    queryFn: () => fetchPublications(page, limit),
  });
}

export { useGetPublications };
