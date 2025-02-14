import {
  Card,
  ListItem,
  ListItemPrefix,
  Typography,
} from "@material-tailwind/react";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { Username } from "@/components/profile/Username.tsx";
import { UAvatar } from "@/components/profile/UAvatar.tsx";

interface Props {
  user: UserSchema;
}

function UserCard(props: Props) {
  return (
    <>
      <Card className="min-w-80 max-w-128" color={"gray"}>
        <ListItem>
          <ListItemPrefix>
            <UAvatar user={props.user} size={"md"} />
          </ListItemPrefix>
          <div>
            <Typography variant="h6" color="blue-gray">
              {props.user.firstName} {props.user.lastName}
            </Typography>
            <Username
              userId={props.user.id}
              userName={props.user.userName}
              color={"blue-900"}
            />
          </div>
        </ListItem>
      </Card>
    </>
  );
}

export { UserCard };
