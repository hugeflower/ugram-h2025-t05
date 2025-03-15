import { host, login } from "@/api/endpoints.ts";
import { useLocation, useNavigate } from "react-router";
import { useUser } from "@/contexts/UserContext.tsx";
import { useEffect } from "react";
import { routes } from "@/router/routes.ts";
import { GoogleSignIn } from "@/components/system/GoogleSignIn.tsx";

function LoginPage() {
  const location = useLocation();
  const { setAuthenticated, setUserId } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const userAuthenticated = params.get("userAuthenticated");
    if (userAuthenticated) {
      localStorage.setItem("userAuthenticated", userAuthenticated);
      setAuthenticated(true);
      setUserId(userAuthenticated);
      navigate(routes.home.path, { replace: true });
    }
  }, [location, navigate]);

  return (
    <div className={"mainContainer pt-10"}>
      <span className={"flex flex-col items-center w-full"}>
        <h1 className={"pb-25 font-sans font-white text-5xl text-amber-50 drop-shadow"}>Login</h1>
        <a href={`${host}/${login}`}>
          <GoogleSignIn />
        </a>
      </span>
    </div>
  );
}

export { LoginPage };
