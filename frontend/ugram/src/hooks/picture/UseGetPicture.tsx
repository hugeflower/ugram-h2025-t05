import { host } from "@/api/endpoints.ts";
import { useQuery } from "@tanstack/react-query";
import { getPictureQueryKey } from "@/hooks/picture/queryKeys.ts";

async function fetchPicture(pictureUrl: string) {
  const response = await fetch(`${host}/${pictureUrl}`, {
    method: "GET",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching publications");
  }
  try {
    const imageBlob = await response.blob();
    return URL.createObjectURL(imageBlob);
  } catch {
    throw new Error("Failed to parse publication data");
  }
}

function useGetPicture(pictureUrl: string) {
  return useQuery({
    queryKey: [getPictureQueryKey, pictureUrl],
    queryFn: () => fetchPicture(pictureUrl),
    enabled: !!pictureUrl,
  });
}

export { useGetPicture };
