import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { Home } from "@/pages/Home.tsx";
import { Navigation } from "@/router/Navigation.tsx";
import { routes } from "@/router/routes.ts";
import { Profile } from "@/pages/Profile.tsx";
import { Users } from "@/pages/Users.tsx";
import { ProtectedRoute } from "@/router/ProtectedRoute.tsx";
import { LoginPage } from "@/pages/LoginPage.tsx";

function Router() {
  return (
    <BrowserRouter>
      <Navigation>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path={routes.home.path} element={<Home />} />
            <Route path={routes.users.path} element={<Users />} />
            <Route path={routes.profile.path} element={<Profile />} />
          </Route>
          <Route path={routes.login.path} element={<LoginPage />} />
          <Route path="*" element={<Navigate to={routes.home.path} replace />} />
        </Routes>
      </Navigation>
    </BrowserRouter>
  );
}

export { Router };
