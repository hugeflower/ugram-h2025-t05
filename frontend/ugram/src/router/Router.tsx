import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { Home } from "@/pages/Home.tsx";
import { Navigation } from "@/router/Navigation.tsx";
import { routes } from "@/router/routes.ts";
import { Profile } from "@/pages/Profile.tsx";
import { Users } from "@/pages/Users.tsx";
import { ProtectedRoute } from "@/router/ProtectedRoute.tsx";
import { Login } from "@/pages/Login.tsx";
import { PublicationInteraction } from "@/pages/PublicationInteraction.tsx";
import ReactGA from "react-ga4";
import { useEffect } from "react";

function Router() {
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: window.location.pathname + window.location.search });
  }, [window.location]);

  return (
    <BrowserRouter>
      <Navigation>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path={routes.home.path} element={<Home />} />
            <Route path={routes.users.path} element={<Users />} />
            <Route path={routes.profile.path} element={<Profile />} />
            <Route path={routes.publication.path} element={<PublicationInteraction />} />
          </Route>
          <Route path={routes.login.path} element={<Login />} />
          <Route path="*" element={<Navigate to={routes.home.path} replace />} />
        </Routes>
      </Navigation>
    </BrowserRouter>
  );
}

export { Router };
