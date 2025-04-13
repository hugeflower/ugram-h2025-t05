import { useQuery } from "@tanstack/react-query";
import { getPopularTagsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { host, popular, publications, tag } from "@/api/endpoints.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function fetchPopularTags(limit: number) {
  const response = await fetch(`${host}/${publications}/${tag}/${popular}?limit=${limit}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching popular tags");
  }
  try {
    return await response.json();
  } catch {
    throw new Error("Failed to parse publication data");
  }
}

function useGetPopularTags(limit: number) {
  return useQuery({
    queryKey: [getPopularTagsQueryKey, limit],
    queryFn: () => fetchPopularTags(limit),
  });
}

export { useGetPopularTags };
