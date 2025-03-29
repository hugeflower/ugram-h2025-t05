import { host, publications } from "@/api/endpoints.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";
import { useQuery } from "@tanstack/react-query";
import { getUserQueryKey } from "@/hooks/users/queryKeys.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import {getPublicationByIdQueryKey} from "@/hooks/publications/queryKeys.ts";

async function fetchPublication(publicationId: string): Promise<PublicationSchema> {
  const response = await fetch(`${host}/${publications}/${publicationId}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching publication");
  }
  try {
    return await response.json();
  } catch {
    throw new Error("Failed to parse publication data");
  }
}

function useGetPublicationById(publicationId: string) {
  return useQuery({
    queryKey: [getPublicationByIdQueryKey, publicationId],
    queryFn: () => fetchPublication(publicationId),
  });
}

export { useGetPublicationById };
