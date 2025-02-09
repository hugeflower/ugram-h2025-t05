import { Avatar } from "@material-tailwind/react";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";

interface Props {
  user: UserSchema; //Utile pour récupérer le lien vers la photo de profil un jour ?
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
}

function UAvatar(props: Props) {
  return (
    <>
      <Avatar //modifier en composant UAvatar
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
