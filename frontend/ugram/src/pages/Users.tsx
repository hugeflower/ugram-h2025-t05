import { useGetUsers } from "@/hooks/users/UseGetUsers.tsx";
import { UsersList } from "@/components/users/UsersList.tsx";
import { UserGroupIcon } from "@heroicons/react/16/solid";
import { UserSearchBar } from "@/components/users/UserSearchBar.tsx";

function Users() {
  const { data: users, isLoading } = useGetUsers();

  return (
    users &&
    !isLoading && (
      <>
        <div className={"flex flex-col items-center pt-20"}>
          <span>
            <UserGroupIcon color="white" title={"User list"} />
            <h1 className={"pb-36 font-sans font-black text-5xl text-amber-50"}>
              User list
            </h1>
          </span>
          <UserSearchBar />
          <UsersList users={users} />
        </div>
      </>
    )
  );
}

export { Users };
