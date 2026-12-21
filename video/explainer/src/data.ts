// Status labels, colours and categories come straight from the app.
export { CATEGORIES, CATEGORY_TILE, STATUS_LABEL, type ItemStatus } from "../../../lib/status";
import type { Card, Person } from "./ui";

// Made-up people for the demo.
export const ALI: Person = { name: "Ali Raza", initials: "AR" }; // lends the calculator
export const SARA: Person = { name: "Sara Khan", initials: "SK" }; // borrows it
export const OMAR: Person = { name: "Omar Farooq", initials: "OF" }; // wants it too

/** The board, as Sara sees it after Ali lists his calculator. */
export const BOARD: Card[] = [
  { id: "calc", name: "TI-84 Plus calculator", category: "Electronics", owner: "Ali Raza", status: "available", foot: "Free now" },
  { id: "chem", name: "Organic Chemistry (Clayden)", category: "Books", owner: "Hina Malik", status: "lent", foot: "With Omar · due 28 Dec" },
  { id: "coat", name: "Lab coat, size M", category: "Lab gear", owner: "Bilal Ahmed", status: "available", foot: "Free now" },
  { id: "badm", name: "Badminton set", category: "Sports", owner: "Zara Sheikh", status: "requested", foot: "1 request waiting" },
  { id: "tent", name: "Camping tent, 4-person", category: "Outdoors", owner: "Usman Tariq", status: "available", foot: "Free now" },
  { id: "tripod", name: "Camera tripod", category: "Electronics", owner: "Hina Malik", status: "lent", foot: "With Sara · due 30 Dec" },
  { id: "kit", name: "Engineering drawing kit", category: "Stationery", owner: "Ayesha Noor", status: "available", foot: "Free now" },
  { id: "phys", name: "Physics (Halliday)", category: "Books", owner: "Omar Farooq", status: "available", foot: "Free now" },
];
