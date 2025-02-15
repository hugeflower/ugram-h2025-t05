import { BrowserRouter, Routes, Route } from "react-router";
import { Home } from "@/pages/Home.tsx";
import { Navigation } from "@/router/Navigation.tsx";
import { routes } from "@/router/routes.ts";
import { Settings } from "@/pages/Settings.tsx";
import { Profile } from "@/pages/Profile.tsx";
import { Users } from "@/pages/Users.tsx";

function Router() {
  return (
    <BrowserRouter>
      <Navigation>
        <Routes>
          <Route path={routes.home.path} element={<Home />} />
          <Route path={routes.users.path} element={<Users />} />
          <Route path={routes.settings.path} element={<Settings />} />
          <Route path={routes.profile.path} element={<Profile />} />
        </Routes>
      </Navigation>
    </BrowserRouter>
  );
}

export { Router };
