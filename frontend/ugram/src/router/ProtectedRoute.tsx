import { Navigate, Outlet } from "react-router-dom";
import { routes } from "./routes.ts";
import { useUser } from "@/contexts/UserContext.tsx";

function ProtectedRoute() {
  const { authenticated } = useUser();
  if (!authenticated) {
    return <Navigate to={routes.login.path} />;
  }
  return <Outlet />;
}

export { ProtectedRoute };
