import { host, publications } from "@/api/endpoints.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getPopularTagsQueryKey, getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { CreatePublicationInput } from "@/api/schemas/publications/publicationSchema.ts";
import { getPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

async function CreatePublication(publication: CreatePublicationInput, picture: File): Promise<void> {
  const formDataPublication = new FormData();
  formDataPublication.append("publicationPicture", picture);
  formDataPublication.append(
    "request",
    new Blob([JSON.stringify(publication)], {
      type: "application/json",
    }),
  );
  const response = await fetch(`${host}/${publications}`, {
    method: "POST",
    body: formDataPublication,
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occured while creating this publication");
  }
}

function useCreatePublication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ body, picture }: { body: CreatePublicationInput; picture: File }) => CreatePublication(body, picture),
    onError: (error) => {
      throw new Error("do something with the error : " + error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getUserPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getPopularTagsQueryKey] });
    },
  });
}

export { useCreatePublication };
