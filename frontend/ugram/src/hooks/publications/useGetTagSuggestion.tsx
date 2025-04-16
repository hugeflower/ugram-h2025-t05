import { host, publications, suggestion, tag } from "@/api/endpoints.ts";
import { useQuery } from "@tanstack/react-query";
import { getTagSuggestionsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";
import { SuggestionSchema } from "@/api/schemas/publications/SuggestionSchema.ts";

async function fetchTagSuggestion(desc: string, limit: number): Promise<SuggestionSchema[]> {
  const response = await fetch(`${host}/${publications}/${tag}/${suggestion}?tag=${desc}&limit=${limit}`, {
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

function useGetTagSuggestion(desc: string, limit: number) {
  return useQuery({
    queryKey: [getTagSuggestionsQueryKey, desc, limit],
    queryFn: () => fetchTagSuggestion(desc, limit),
  });
}

export { useGetTagSuggestion };
