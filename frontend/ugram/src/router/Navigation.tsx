import { Menu } from "@/router/Menu";
import { Logo } from "@/components/system/Logo.tsx";

function Navigation({ children }: { children: React.ReactElement }) {
  return (
    <div className={"navigation-layout h-screen w-screen navigation-bg"}>
      <div className={"pt-6 pl-6"}>
        <Logo />
      </div>
      <div> {children} </div>
      <Menu className={"fixed bottom-6 right-6 z-10"} />
    </div>
  );
}

export { Navigation };
