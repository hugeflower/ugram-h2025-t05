import { Avatar, Tooltip, Typography } from "@material-tailwind/react";
import { Notification } from "@/api/schemas/notifications/notificationSchema.ts";
import { useNavigate } from "react-router";
import { useSetSeenNotification } from "@/hooks/notifications/UseSetSeenNotification.tsx";
import { ClockIcon, EyeIcon } from "@heroicons/react/16/solid";

interface Props {
  notification: Notification;
}
function NotificationItem(props: Props) {
  const navigate = useNavigate();
  const { mutate } = useSetSeenNotification();

  function redirectToPublication() {
    seenNotification();
    navigate(`/publication?id=${props.notification.publicationId}`);
  }

  function seenNotification() {
    mutate({ notificationId: props.notification.id });
  }

  console.log(props);

  return (
    <>
      <div className={"flex gap-1 py-1 hover:bg-gray-800 rounded-xl p-1 w-full"}>
        <div>
          <Avatar size="lg" src={props.notification.thumbnailUrl} alt="avatar" variant="rounded" />
        </div>
        <div onClick={redirectToPublication} className="flex flex-col gap-1">
          {props.notification.type === "COMMENT" ? (
            <Typography variant="small" color="white" className="font-normal">
              @{props.notification.fromUser} commented on your publication!
            </Typography>
          ) : null}
          {props.notification.type === "REACTION" ? (
            <Typography variant="small" color="white" className="font-normal">
              @{props.notification.fromUser} reacted to your publication!
            </Typography>
          ) : null}

          <Typography color={"gray"} className="flex items-center gap-1 text-sm font-medium">
            <ClockIcon className={"w-3 h-3"} />
            {props.notification.creationDateTime.split("T")[0]}
          </Typography>
        </div>
        <div className={"ml-auto"}>
          <Tooltip content="Mark as read">
            <EyeIcon onClick={seenNotification} className={"w-5 mr-2"} />
          </Tooltip>
        </div>
      </div>
    </>
  );
}

export { NotificationItem };
