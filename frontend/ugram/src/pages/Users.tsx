import { useGetUsers } from "@/hooks/users/UseGetUsers.tsx";
import { UsersList } from "@/components/users/UsersList.tsx";
import { UserGroupIcon } from "@heroicons/react/16/solid";
import { UserSearchBar } from "@/components/users/UserSearchBar.tsx";
import { useInView } from "react-intersection-observer";
import { LegacyRef, useEffect } from "react";

function Users() {
  //const { data: users, isLoading } = useGetUsers();
  const { data: users, fetchNextPage, hasNextPage, isLoading: isLoadingUsers } = useGetUsers(0, 2);

  const { ref, inView } = useInView({
    rootMargin: "20px",
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  return (
    users &&
    !isLoadingUsers && (
      <>
        <div className={"flex flex-col items-center pt-20"}>
          <span>
            <UserGroupIcon color="white" title={"User list"} />
            <h1 className={"pb-36 font-sans font-black text-5xl text-amber-50"}>User list</h1>
          </span>
          <UserSearchBar />
          <UsersList users={users?.pages.flatMap((page) => page.data) ?? []} />
          {!isLoadingUsers && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
        </div>
      </>
    )
  );
}

export { Users };
