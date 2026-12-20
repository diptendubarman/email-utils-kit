export function getDomain(email: string): string | null {
  const parts = email.split("@");
  if (parts.length !== 2) return null;
  return parts[1].toLowerCase();
}

export function getUsername(email: string): string | null {
  const parts = email.split("@");
  if (parts.length !== 2) return null;
  return parts[0].toLowerCase();
}
