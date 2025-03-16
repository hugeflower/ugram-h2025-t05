const routes = {
  home: {
    path: "/",
    name: "Home",
  },
  profile: {
    path: "/profile",
    name: "Profile",
  },
  users: {
    path: "/users",
    name: "Users",
  },
  login: {
    path: "/login",
    name: "Login",
    withQuery: (params: Record<string, string>) => {
      const query = new URLSearchParams(params).toString();
      return `/login?${query}`;
    },
  },
};

export { routes };
