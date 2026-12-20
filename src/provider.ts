import publicProviderDomainsJson from "./data/public-provider-domains.json";
import { getDomain } from "./utils";

type PublicProviderType = string[];

// Normalize JSON into a Set<string> of domains
function buildProviderSet(json: PublicProviderType): Set<string> {
  return new Set(json.map((d) => d.toLowerCase()));
}

const PUBLIC_DOMAINS = buildProviderSet(
  publicProviderDomainsJson as PublicProviderType
);

export function isPublicProvider(email: string): boolean {
  const domain = getDomain(email);
  if (!domain) return false;
  return PUBLIC_DOMAINS.has(domain);
}
