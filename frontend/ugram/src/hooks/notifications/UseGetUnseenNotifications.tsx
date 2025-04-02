import { host, notifications, unseen } from "@/api/endpoints.ts";
import { createBearerToken } from "@/api/TokenUtils.ts";
import { Notification } from "@/api/schemas/notifications/notificationSchema.ts";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getNotificationsQueryKey } from "@/hooks/publications/queryKeys.ts";

async function fetchUnseenNotifications(pageParam: number, limit: number): Promise<{ data: Notification[]; nextPage: number | null }> {
  const response = await fetch(`${host}/${notifications}/${unseen}?page=${pageParam}&limit=${limit}`, {
    method: "GET",
    headers: {
      Authorization: createBearerToken(),
    },
  });
  if (!response.ok) {
    throw new Error("An error occurred while fetching notifications");
  }
  try {
    const data = await response.json();
    return {
      data,
      nextPage: data.length < limit ? null : pageParam + 1,
    };
  } catch {
    throw new Error("Failed to parse notification data");
  }
}

function useGetUnseenNotifications(page: number = 0, limit: number = 20) {
  return useInfiniteQuery({
    queryKey: [getNotificationsQueryKey, page],
    queryFn: ({ pageParam = page }) => fetchUnseenNotifications(pageParam, limit),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

export { useGetUnseenNotifications };
