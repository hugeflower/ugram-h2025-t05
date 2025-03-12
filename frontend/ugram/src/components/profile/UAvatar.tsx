import { Avatar } from "@material-tailwind/react";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";

interface Props {
  user: UserSchema;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
}

function UAvatar(props: Props) {
  return (
    <>
      <Avatar
        src={props.user.profilePictureUrl ? props.user.profilePictureUrl : "https://docs.material-tailwind.com/img/face-2.jpg"}
        alt="https://docs.material-tailwind.com/img/face-2.jpg"
        size={props.size ? props.size : "xxl"}
        variant="rounded"
        withBorder={true}
        color="purple"
      />
    </>
  );
}

export { UAvatar };
