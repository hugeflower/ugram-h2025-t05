import { useGetUsers } from "@/hooks/users/UseGetUsers.tsx";
import { UsersList } from "@/components/users/UsersList.tsx";
import { SearchBar } from "@/components/inputs/SearchBar.tsx";
import { useInView } from "react-intersection-observer";
import { LegacyRef, useEffect, useState } from "react";
import { useGetUsersByUsername } from "@/hooks/users/UseGetUsersByUsername.tsx";
import { SearchMentionSchema } from "@/api/schemas/publications/mentionSchema.ts";

function Users() {
  const [searchResult, setSearchResult] = useState("");

  const { data: usersAll, fetchNextPage: fetchNextPageAll, hasNextPage: hasNextPageAll, isLoading: isLoadingAllUsers, refetch: refetchAll } = useGetUsers(0, 6);
  const {
    data: usersSearch,
    fetchNextPage: fetchNextPageSearch,
    hasNextPage: hasNextPageSearch,
    isLoading: isLoadingSearchUsers,
    refetch: refetchSearch,
  } = useGetUsersByUsername(searchResult.substring(1), 0, 6);

  const { ref, inView } = useInView({
    rootMargin: "20px",
  });

  useEffect(() => {
    if (searchResult) {
      if (inView && hasNextPageSearch) {
        fetchNextPageSearch();
      }
    } else {
      if (inView && hasNextPageAll) {
        fetchNextPageAll();
      }
    }
  }, [inView, hasNextPageAll, fetchNextPageAll, fetchNextPageSearch, hasNextPageSearch]);

  useEffect(() => {
    if (searchResult != "" && searchResult.length > 2) {
      refetchSearch();
    } else {
      refetchAll();
    }
  }, [searchResult, refetchSearch, refetchAll]);

  return (
    (usersAll || usersSearch) &&
    (!isLoadingAllUsers || !isLoadingSearchUsers) && (
      <>
        <div className={"flex flex-col items-center pt-20"}>
          <span className={"flex flex-col items-center"}>
            <h1 className={"pb-36 font-sans font-black text-5xl text-amber-50 drop-shadow"}>Users list</h1>
          </span>
          <SearchBar
            value={searchResult}
            onInput={() => {
              return 0;
            }}
            onSubmit={setSearchResult}
            placeholder={"Search for a username : @user.name"}
            schema={SearchMentionSchema}
          />
          {searchResult != "" ? (
            <UsersList users={usersAll?.pages.flatMap((page) => page.data) ?? []} />
          ) : (
            <UsersList users={usersSearch?.pages.flatMap((page) => page.data) ?? []} />
          )}
          {!(isLoadingAllUsers || isLoadingSearchUsers) && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
        </div>
      </>
    )
  );
}

export { Users };
