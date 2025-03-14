const host: string = import.meta.env.VITE_API_BASE_URL;
const users = "users";
const publications = "publications";
const feed = "feed";
const pictures = "pictures";
const login = "oauth2/authorization/google-client";
const logout = "logout";

{
  console.log(host);
}

export { host, users, publications, feed, pictures, login, logout };
