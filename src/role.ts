import { getUsername } from "./utils";

const ROLE_EMAILS = new Set([
  "admin",
  "support",
  "info",
  "sales",
  "contact",
  "billing",
  "help",
  "service",
  "team",
  "hello",
  "career",
  "jobs",
]);

export function isRoleEmail(email: string): boolean {
  const username = getUsername(email);
  if (!username) return false;
  return ROLE_EMAILS.has(username);
}
