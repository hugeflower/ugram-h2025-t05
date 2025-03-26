import { comments, host, publications } from "@/api/endpoints.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";
import { CreateCommentInput } from "@/api/schemas/publications/commentSchema.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getPublicationsQueryKey, getUserPublicationsQueryKey } from "@/hooks/publications/queryKeys.ts";

async function CreatePublicationComment(comment: CreateCommentInput): Promise<void> {
  const response = await fetch(`${host}/${publications}/${comments}`, {
    method: "POST",
    body: JSON.stringify(comment),
    headers: {
      Authorization: createBearerToken(),
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error("An error occured while adding the comment to this publication");
  }
}

function useCreatePublicationComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateCommentInput) => CreatePublicationComment(body),
    onError: (error) => {
      throw new Error("do something with the error : " + error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getPublicationsQueryKey] });
      queryClient.invalidateQueries({ queryKey: [getUserPublicationsQueryKey] });
    },
  });
}

export { useCreatePublicationComment };
