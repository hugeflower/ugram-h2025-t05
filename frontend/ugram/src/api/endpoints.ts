const host: string = import.meta.env.VITE_API_BASE_URL;
const users = "users";
const searchByUsername = "searchByUsername";
const publications = "publications";
const comments = "comments";
const reactions = "reactions";
const feed = "feed";
const tag = "tag";
const description = "description";
const suggestions = "suggestions";
const pictures = "pictures";
const login = "oauth2/authorization/google-client";
const logout = "logout";
const notifications = "notifications";
const unseen = "unseen";
const seen = "seen";
const popular = "popular";

export {
  host,
  users,
  publications,
  feed,
  pictures,
  searchByUsername,
  tag,
  description,
  login,
  logout,
  comments,
  reactions,
  notifications,
  unseen,
  seen,
  popular,
  suggestions,
};
