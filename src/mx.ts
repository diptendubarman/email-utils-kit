import dns from "node:dns/promises";
import { getDomain } from "./utils";

export async function hasValidMX(email: string): Promise<boolean> {
  try {
    const domain = getDomain(email);
    if (!domain) return false;
    const records = await dns.resolveMx(domain);
    return records && records.length > 0;
  } catch {
    return false;
  }
}
