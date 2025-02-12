import { useGetUsers } from "@/hooks/users/UserGetUsers.tsx";
function Home() {
  const { data } = useGetUsers(0, 2);
  console.log(data); // exemple d'utilisation

  return (
    <>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
      <h1 className={"title"}>Home</h1>
    </>
  );
}

export { Home };
