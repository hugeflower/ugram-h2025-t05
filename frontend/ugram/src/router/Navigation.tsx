import { Menu } from "@/router/Menu";

function Navigation({ children }: { children: React.ReactElement }) {
  return (
    <div className={"navigation-layout h-screen w-screen"}>
      <div> {children} </div>
      <Menu className={"absolute bottom-6 md:top-6 right-6"} />
    </div>
  );
}

export { Navigation };
