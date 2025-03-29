import { host, notifications, seen } from "@/api/endpoints.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getNotificationsQueryKey } from "@/hooks/publications/queryKeys.ts";

interface Props {
  notificationId: string;
}

async function setSeenNotification({ notificationId }: Props): Promise<void> {
  const response = await fetch(`${host}/${notifications}/${notificationId}/${seen}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occured while updating this publication");
  }
}

function useSetSeenNotification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (props: Props) => setSeenNotification(props),
    onError: (error) => {
      console.log("do something with the error", error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getNotificationsQueryKey] });
    },
  });
}

export { useSetSeenNotification };
