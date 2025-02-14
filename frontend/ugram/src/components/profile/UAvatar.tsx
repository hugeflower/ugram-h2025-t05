import { Avatar } from "@material-tailwind/react";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { useGetPicture } from "@/hooks/picture/UseGetPicture.tsx";

interface Props {
  user: UserSchema;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
}

function UAvatar(props: Props) {
  const pictureData = props.user.profilePictureUrl && useGetPicture(props.user.profilePictureUrl).data;

  return (
    <>
      <Avatar
        src={pictureData}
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
