import { host, login } from "@/api/endpoints.ts";
import { useLocation, useNavigate } from "react-router";
import { useUser } from "@/contexts/UserContext.tsx";
import { useEffect } from "react";
import { routes } from "@/router/routes.ts";
import { GoogleSignIn } from "@/components/system/GoogleSignIn.tsx";
import ReactGA from "react-ga4";

function Login() {
  const location = useLocation();
  const { setAuthenticated, setUserId } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const userAuthenticated = params.get("userAuthenticated");
    const idToken = params.get("idToken");
    if (userAuthenticated && idToken) {
      ReactGA.event({
        category: "OAuthLogin",
        action: "Login",
      });
      localStorage.setItem("userAuthenticated", userAuthenticated);
      localStorage.setItem("idToken", idToken);
      setAuthenticated(true);
      setUserId(userAuthenticated);
      navigate(routes.home.path, { replace: true });
    }
  }, [location, navigate]);

  return (
    <div className={"mainContainer pt-10"}>
      <span className={"flex flex-col items-center w-full"}>
        <h1 className={"pb-25 font-sans font-white text-5xl text-amber-50 drop-shadow"}>La Quete des biscuits disparus... 🍪 ??? 🍪</h1>
        <a href={`${host}/${login}`}>
          <GoogleSignIn />
        </a>
      </span>
    </div>
  );
}

export { Login };
