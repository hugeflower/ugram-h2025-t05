import { useGetUnseenNotifications } from "@/hooks/notifications/UseGetUnseenNotifications.tsx";
import { NotificationCounter } from "@/components/notifications/NotificationCounter.tsx";
// import { useSetSeenNotification } from "@/hooks/notifications/UseSetSeenNotification.tsx";
import { Notification } from "@/api/schemas/notifications/notificationSchema.ts";

interface Props {
  className: string;
}
function NotificationMenu({ className }: Props) {
  const { data, isLoading } = useGetUnseenNotifications();
  // const { mutate } = useSetSeenNotification();

  function getNotificationsList(): Notification[] {
    return data?.pages.flatMap((page) => page.data) ?? [];
  }

  function getNotificationCount(): number {
    return getNotificationsList().length;
  }

  return (
    !isLoading && (
      <div className={className}>
        <NotificationCounter count={getNotificationCount()} />
        <ul hidden={true}>
          <li>Notification 1</li>
          <li>Notification 2</li>
          <li>Notification 3</li>
        </ul>
      </div>
    )
  );
}

export { NotificationMenu };
