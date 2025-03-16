import { useMutation, useQueryClient } from "@tanstack/react-query";
import { host, publications } from "@/api/endpoints.ts";
import { getPublicationsQueryKey, getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

function useDeletePublication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (publicationId: string) => deletePublication(publicationId),
    onError: (error) => {
      console.log("do something with the error", error); // alert success
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getUserPublicationsQueryKey] });
    },
  });

  async function deletePublication(publicationId: string): Promise<void> {
    const response = await fetch(`${host}/${publications}/${publicationId ?? ""}`, {
      method: "DELETE",
      headers: {
        Authorization: createBearerToken(),
      },
    });
    if (!response.ok) {
      throw new Error("An error occurred while deleting the publication");
    }
  }
}

export { useDeletePublication };
