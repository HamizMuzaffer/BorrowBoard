// Every outbound link on the landing page lives here.
// The app (login, board, My Stuff) is a separate Next.js project:
// set NEXT_PUBLIC_APP_URL to its deployed URL (e.g. on Vercel).
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001").replace(/\/$/, "");

export const links = {
  app: APP_URL,
  login: `${APP_URL}/login`,
  board: `${APP_URL}/board`,
  newItem: `${APP_URL}/items/new`,
  myStuff: `${APP_URL}/my-stuff`,
};

// In-page sections
export const sections = {
  top: "#top",
  ledger: "#ledger",
  how: "#how",
  myStuff: "#my-stuff",
  board: "#board",
  trust: "#trust",
} as const;
