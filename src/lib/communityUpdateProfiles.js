import { cleanText } from "./text.js";

export function communityUpdateProfileLinks(people = []) {
  const links = new Map();
  for (const person of people) {
    const name = cleanText(person?.name).trim();
    const path = String(person?.path || "").trim().replace(/\/$/, "");
    // These are profile links, not the update's external source URL.
    if (name && /^\/people\/[^/?#\\\s]+$/.test(path) && !links.has(path)) {
      links.set(path, { name, path });
    }
  }
  return [...links.values()];
}
