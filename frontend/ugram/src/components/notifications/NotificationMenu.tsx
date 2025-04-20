import { useGetUnseenNotifications } from "@/hooks/notifications/UseGetUnseenNotifications.tsx";
import { NotificationCounter } from "@/components/notifications/NotificationCounter.tsx";
import { Notification } from "@/api/schemas/notifications/notificationSchema.ts";
import { Menu, MenuHandler, MenuItem, MenuList } from "@material-tailwind/react";
import { NotificationItem } from "@/components/notifications/NotificationItem.tsx";

interface Props {
  className: string;
}
function NotificationMenu({ className }: Props) {
  const { data, isLoading } = useGetUnseenNotifications();

  function getNotificationsList(): Notification[] {
    return data?.pages.flatMap((page) => page.data) ?? [];
  }

  function getNotificationCount(): number {
    return getNotificationsList().length;
  }

  return (
    !isLoading && (
      <div className={className}>
        <Menu>
          <MenuHandler>
            <div className={"p-0 m-0"}>
              <NotificationCounter count={getNotificationCount()} />
            </div>
          </MenuHandler>
          {getNotificationCount() > 0 && (
            <MenuList className="flex flex-col gap-2 bg-gray-900 text-white border border-gray-700 shadow-lg max-h-72 w-full lg:w-fit lg:max-w-300">
              {getNotificationsList().map((notif: Notification, i: number) => (
                <MenuItem className="flex items-center gap-4 p-0" key={i}>
                  <NotificationItem notification={notif} />
                </MenuItem>
              ))}
            </MenuList>
          )}
        </Menu>
      </div>
    )
  );
}

export { NotificationMenu };
