import { UAvatar } from "@/components/profile/UAvatar.tsx";
import { DisplayName } from "@/components/profile/DisplayName.tsx";
import { Username } from "@/components/profile/Username.tsx";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";

interface Props {
  user: UserSchema;
}
function ProfileHeader(props: Props) {
  return (
    <section className={"profileHeader"}>
      <UAvatar user={props.user} />
      <div className={"profileIdentification"}>
        <DisplayName
          firstName={props.user.firstName}
          lastName={props.user.lastName}
        />
        <Username userName={props.user.userName} userId={props.user.id} />
      </div>
    </section>
  );
}

export { ProfileHeader };
