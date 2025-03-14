import { useMutation, useQueryClient } from "@tanstack/react-query";
import { host, publications } from "@/api/endpoints.ts";
import { getPublicationsQueryKey, getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";

function useDeletePublicationsByUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deletePublicationsByUser(),
    onError: (error) => {
      console.log("do something with the error", error); // alert success
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getUserPublicationsQueryKey] });
    },
  });

  async function deletePublicationsByUser(): Promise<void> {
    const response = await fetch(`${host}/${publications}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error("An error occurred while deleting all the publications");
    }
  }
}

export { useDeletePublicationsByUser };
