import "@/assets/styles/profile.css";
import { ProfileHeader } from "@/components/profile/ProfileHeader.tsx";
import { ProfileTabMenu } from "@/components/profile/ProfileTabMenu.tsx";
import { useGetUser } from "@/hooks/users/UseGetUser.tsx";
import { useGetUserPublications } from "@/hooks/publications/UseGetUserPublications.tsx";
import { useUser } from "@/contexts/UserContext.tsx";
import { useInView } from "react-intersection-observer";
import { LegacyRef, useEffect } from "react";
// import { useUpdateUser } from "@/hooks/users/UseUpdateUser.tsx";
// import { UpdateUserSchema } from "@/api/schemas/users/userSchema.ts";

function Profile() {
  // const mutation = useUpdateUser();
  const { data: user, isLoading: isLoadingUser } = useGetUser(useUser().userId ?? "");
  const { data: publications, fetchNextPage, hasNextPage, isLoading: isLoadingPublications } = useGetUserPublications(useUser().userId ?? "", 0, 2);

  const { ref, inView } = useInView({
    rootMargin: "20px",
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  // exemple pour modifier les informations de l'utilisateur lorsque le form est submit
  // function handleUpdateUser(formData: UpdateUserSchema) {
  //   mutation.mutate({
  //     userId: useUser().userId ?? "",
  //     body: formData,
  //   });
  // }

  return (
    user &&
    !isLoadingUser &&
    !isLoadingPublications && (
      <>
        <div className={"mainContainer"}>
          <ProfileHeader user={user} />
          <ProfileTabMenu user={user} publications={publications?.pages.flatMap((page) => page.data) ?? []} />
          {!isLoadingPublications && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
        </div>
      </>
    )
  );
}

export { Profile };
