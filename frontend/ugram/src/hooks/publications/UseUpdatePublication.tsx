import { host, publications } from "@/api/endpoints.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { getPublicationsQueryKey, getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";

async function UpdatePublication(publication: PublicationSchema): Promise<void> {
  const response = await fetch(`${host}/${publications}/${publication.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(publication),
  });
  if (!response.ok) {
    throw new Error("An error occured while creating this publication");
  }
}

function useUpdatePublication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ publication }: { publication: PublicationSchema }) => UpdatePublication(publication),
    onError: (error) => {
      console.log("do something with the error", error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getUserPublicationsQueryKey] });
    },
  });
}

export { useUpdatePublication };
