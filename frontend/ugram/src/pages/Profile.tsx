import "@/assets/styles/profile.css";
import { ProfileHeader } from "@/components/profile/ProfileHeader.tsx";
import { ProfileTabMenu } from "@/components/profile/ProfileTabMenu.tsx";
import { useGetUser } from "@/hooks/users/UseGetUser.tsx";
import { useGetUserPublications } from "@/hooks/publications/UseGetUserPublications.tsx";
import { useInView } from "react-intersection-observer";
import { LegacyRef, useEffect } from "react";

function Profile() {
  const { data: user, isLoading: isLoadingUser } = useGetUser(
    "e2894a7a-a125-4826-8902-0b3557c3326f", //À changer pour les tests
  );

  const {
    data: publications,
    fetchNextPage,
    hasNextPage,
    isLoading: isLoadingPublications,
  } = useGetUserPublications("e2894a7a-a125-4826-8902-0b3557c3326f", 0, 2);

  const { ref, inView } = useInView({
    rootMargin: "20px",
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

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
