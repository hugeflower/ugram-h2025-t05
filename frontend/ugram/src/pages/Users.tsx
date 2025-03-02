import { useGetUsers } from "@/hooks/users/UseGetUsers.tsx";
import { UsersList } from "@/components/users/UsersList.tsx";
import { UserSearchBar } from "@/components/users/UserSearchBar.tsx";
import { useInView } from "react-intersection-observer";
import { LegacyRef, useEffect, useState } from "react";

function Users() {
  const [searchResult, setSearchResult] = useState("");

  useEffect(() => {
    refetch();
    console.log("coucou");
  }, [searchResult]);

  const { data: users, fetchNextPage, hasNextPage, isLoading: isLoadingUsers, refetch } = useGetUsers(0, 6);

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
          <span className={"flex flex-col items-center"}>
            <h1 className={"pb-36 font-sans font-black text-5xl text-amber-50 drop-shadow"}>Users list</h1>
          </span>
          <UserSearchBar searchResult={searchResult} onSearch={setSearchResult} />
          <UsersList users={users?.pages.flatMap((page) => page.data) ?? []} />
          {!isLoadingUsers && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
        </div>
      </>
    )
  );
}

export { Users };
