import disposableDomainsJson from "./data/disposable-domains.json";
import { getDomain } from "./utils";

type DisposableJsonType = string[];

// Normalize JSON into a Set<string> of domains
function buildDisposableSet(json: DisposableJsonType): Set<string> {
  return new Set(json.map((d) => d.toLowerCase()));
}

const DISPOSABLE_SET = buildDisposableSet(
  disposableDomainsJson as DisposableJsonType
);

/**
 * Check if the email is from a disposable provider
 */
export function isDisposable(email: string): boolean {
  const domain = getDomain(email);
  if (!domain) return false;
  return DISPOSABLE_SET.has(domain);
}
