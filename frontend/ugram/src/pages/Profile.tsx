import "@/assets/styles/profile.css";
import { ProfileHeader } from "@/components/profile/ProfileHeader.tsx";
import { ProfileTabMenu } from "@/components/profile/ProfileTabMenu.tsx";
import { useGetUser } from "@/hooks/users/UseGetUser.tsx";
import { useGetUserPublications } from "@/hooks/publications/UseGetUserPublications.tsx";
import { useUser } from "@/contexts/UserContext.tsx";
import { useInView } from "react-intersection-observer";
import { LegacyRef, useEffect } from "react";
import { UpdateUserForm } from "@/components/profile/UpdateUserForm.tsx";
import { UpdateUserInput } from "@/api/schemas/users/userSchema.ts";

function Profile() {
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

  function defaultValues() {
    return user
      ? {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phoneNumber: user.phoneNumber,
        }
      : ({} as UpdateUserInput);
  }

  return (
    user &&
    !isLoadingUser &&
    !isLoadingPublications && (
      <>
        <UpdateUserForm defaultValues={defaultValues()} />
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
