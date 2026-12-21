// Every app link on the landing page lives here.
// The landing page, login and the app are one Next.js app, so these are internal paths.
export const links = {
  login: "/login",
  signup: "/signup",
  board: "/board",
  newItem: "/items/new",
  myStuff: "/my-stuff",
};

// In-page sections
export const sections = {
  top: "#top",
  watch: "#watch",
  ledger: "#ledger",
  how: "#how",
  board: "#board",
} as const;
