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
        src="https://docs.material-tailwind.com/img/face-2.jpg"
        alt="avatar"
        size={props.size ? props.size : "xxl"}
        variant="rounded"
        withBorder={true}
        color="purple"
      />
    </>
  );
}

export { UAvatar };
