import "@/assets/styles/profile.css";
import { ProfileHeader } from "@/components/profile/ProfileHeader.tsx";
import { ProfileTabMenu } from "@/components/profile/ProfileTabMenu.tsx";
import { useGetUser } from "@/hooks/users/UseGetUser.tsx";
import { useGetUserPublications } from "@/hooks/publications/UseGetUserPublications.tsx";

function Profile() {
  const { data: user, isLoading } = useGetUser(
    "b47480ca-6974-4dcc-8fd0-ef9292cb62a0", //À changer pour les tests
  );
  const { data: publications } = useGetUserPublications(
    "3fa85f64-5717-4562-b3fc-2c963f66afa6", //À changer pour les tests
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
