import { Menu } from "@/router/Menu";
import { Logo } from "@/components/system/Logo.tsx";
import { UModalOpener } from "@/components/UModal/UModalOpener.tsx";
import { UPlusRoundButton } from "@/components/system/UPlusRoundButton.tsx";
import { PublicationCreationForm } from "@/components/publication/PublicationCreationForm.tsx";

function Navigation({ children }: { children: React.ReactElement }) {
  return (
    <div className={"navigation-layout h-screen w-screen navigation-bg"}>
      <div className={"pt-6 pl-6"}>
        <Logo />
      </div>
      <div> {children} </div>
      <UModalOpener icon={<UPlusRoundButton />} className={"fixed bottom-6 right-6 z-10"}>
        <PublicationCreationForm />
      </UModalOpener>
      <Menu className={"fixed bottom-21 right-6 z-10"} />
    </div>
  );
}

export { Navigation };
