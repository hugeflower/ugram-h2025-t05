import "@/assets/styles/profile.css";
import { ProfileHeader } from "@/components/profile/ProfileHeader.tsx";
import { ProfileTabMenu } from "@/components/profile/ProfileTabMenu.tsx";
import { useGetUser } from "@/hooks/users/UseGetUser.tsx";
import { useGetUserPublications } from "@/hooks/publications/UseGetUserPublications.tsx";

function Profile() {
  const { data: user, isLoading } = useGetUser(
    "e2894a7a-a125-4826-8902-0b3557c3326f", //À changer pour les tests
  );
  const { data: publications } = useGetUserPublications(
    "e2894a7a-a125-4826-8902-0b3557c3326f", //À changer pour les tests
  );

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
