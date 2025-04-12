import { host, publications } from "@/api/endpoints.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdatePublicationInput } from "@/api/schemas/publications/publicationSchema.ts";
import {
  getPopularTagsQueryKey,
  getPublicationsQueryKey,
  getUserPublicationsQueryKey
} from "@/hooks/publications/queryKeys.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";

interface Props {
  body: UpdatePublicationInput;
  publicationId: string;
}

async function UpdatePublication({ body, publicationId }: Props): Promise<void> {
  const response = await fetch(`${host}/${publications}/${publicationId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: createBearerToken(),
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("An error occured while creating this publication");
  }
}

function useUpdatePublication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (props: Props) => UpdatePublication(props),
    onError: (error) => {
      console.log("do something with the error", error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getUserPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getPopularTagsQueryKey] });
    },
  });
}

export { useUpdatePublication };
