import "@/assets/styles/profile.css";
import { ProfileHeader } from "@/components/profile/ProfileHeader.tsx";
import { ProfileTabMenu } from "@/components/profile/ProfileTabMenu.tsx";
import { useGetUser } from "@/hooks/users/UseGetUser.tsx";
import { useGetUserPublications } from "@/hooks/publications/UseGetUserPublications.tsx";
import { useUser } from "@/contexts/UserContext.tsx";

function Profile() {
  const { data: user, isLoading } = useGetUser(useUser().userId ?? "");
  const { data: publications } = useGetUserPublications(useUser().userId ?? "");

  return (
    user &&
    !isLoading && (
      <>
        <div className={"mainContainer"}>
          <ProfileHeader user={user} />
          <ProfileTabMenu user={user} publications={publications ?? []} />
        </div>
      </>
    )
  );
}

export { Profile };
