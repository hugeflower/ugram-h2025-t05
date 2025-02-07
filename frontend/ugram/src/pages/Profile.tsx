import { Logo } from "@/components/system/Logo.tsx";
import { Avatar } from "@material-tailwind/react";
// import {useGetUser} from "@/hooks/users/UseGetUser.tsx";

function Profile() {
  // const { data, isLoading, error } = useGetUser(userId); ### usage example
  return (
    <>
      <section className={"bg-gradient-to-t from-zinc-900 to-blue-800"}>
        <Logo />
        <div className={"flex flex-col items-center"}>
          <Avatar
            src="https://docs.material-tailwind.com/img/face-2.jpg"
            alt="avatar"
            size="xl"
            variant="rounded"
            withBorder={true}
            className={"border-linear-to-r/srgb from-violet-600 to-blue-900"}
          />
          <span>Utiliser le hook pour getUserName et Surname</span>
          <span>Utiliser le hook pour getUserUsername</span>
        </div>
      </section>
    </>
  );
}

export { Profile };
