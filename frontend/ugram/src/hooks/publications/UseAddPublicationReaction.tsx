import { host, publications, reactions } from "@/api/endpoints.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getPublicationByIdQueryKey, getPublicationsQueryKey, getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";

async function AddPublicationReaction(publicationId: string): Promise<void> {
  const response = await fetch(`${host}/${publications}/${reactions}`, {
    method: "POST",
    body: JSON.stringify({ publicationId }),
    headers: {
      Authorization: createBearerToken(),
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while adding reaction to publication");
  }
}

function useAddPublicationReaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (publicationId: string) => AddPublicationReaction(publicationId),
    onError: (error) => {
      throw new Error("do something with the error : " + error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getPublicationByIdQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getUserPublicationsQueryKey] });
    },
  });
}

export { useAddPublicationReaction };
