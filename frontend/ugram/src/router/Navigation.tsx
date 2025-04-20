import { Menu } from "@/router/Menu";
import { Logo } from "@/components/system/Logo.tsx";
import { UModal } from "@/components/system/modal/UModal.tsx";
import { UPlusRoundButton } from "@/components/system/UPlusRoundButton.tsx";
import { PublicationCreationForm } from "@/components/publication/inputs/PublicationCreationForm.tsx";
import { useUser } from "@/contexts/UserContext.tsx";
import { NotificationMenu } from "@/components/notifications/NotificationMenu.tsx";

function Navigation({ children }: { children: React.ReactElement }) {
  const { authenticated } = useUser();
  return (
    <div className={"navigation-layout h-screen w-screen navigation-bg"}>
      <div className={"pt-6 pl-6 lg:pt-8 lg:pl-8"}>
        <Logo />
      </div>
      <div> {children} </div>
      {authenticated && (
        <>
          <UModal icon={<UPlusRoundButton />} className={"fixed bottom-6 right-6 z-10"} title={"Create a publication"}>
            <PublicationCreationForm />
          </UModal>
          <NotificationMenu className={"fixed bottom-21 right-6 z-10"} />
          <Menu className={"fixed bottom-36 right-6 z-10"} />
        </>
      )}
    </div>
  );
}

export { Navigation };
