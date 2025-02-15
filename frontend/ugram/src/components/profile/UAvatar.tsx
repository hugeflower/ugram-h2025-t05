import { Avatar } from "@material-tailwind/react";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { useGetPicture } from "@/hooks/picture/UseGetPicture.tsx";

interface Props {
  user: UserSchema;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
}

function UAvatar(props: Props) {
    const { data } = useGetPicture(props.user.profilePictureUrl ?? "");
    const pictureData = props.user.profilePictureUrl ? data : undefined;

  return (
    <>
      <Avatar
        src={pictureData ? pictureData : "https://docs.material-tailwind.com/img/face-2.jpg"}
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
