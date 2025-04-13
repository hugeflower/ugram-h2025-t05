import { host, publications, description, suggestions} from "@/api/endpoints.ts";
import { useQuery } from "@tanstack/react-query";
import { getDescriptionSuggestionsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function fetchDescriptionSuggestion(desc: string, limit: number): Promise<{ data: PublicationSchema[]; nextPage: number | null }> {
  const response = await fetch(`${host}/${publications}/${description}/${suggestions}?description=${desc}&limit=${limit}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching publications with description : " + desc);
  }
  try {
    return await response.json();
  } catch {
    throw new Error("Failed to parse publication data");
  }
}

function useGetDescriptionSuggestion(desc: string, limit: number) {
  return useQuery({
    queryKey: [getDescriptionSuggestionsQueryKey, desc, limit],
    queryFn: () => fetchDescriptionSuggestion(desc, limit),
  });
}

export { useGetDescriptionSuggestion };
