import assert from "node:assert";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const SOURCE_URL =
  "https://raw.githubusercontent.com/disposable/disposable-email-domains/master/domains_strict.txt";

// __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ----------------------------------
// Utility: normalize + unique
// ----------------------------------
function normalizeUnique(list = []) {
  return [
    ...new Set(list.map((d) => d.trim().toLowerCase()).filter(Boolean)),
  ].sort();
}

// ----------------------------------
// Fetch & Build Disposable List
// ----------------------------------
async function buildDisposableDomains() {
  const res = await fetch(SOURCE_URL);

  if (!res.ok) {
    throw new Error(`Failed to fetch disposable domains: ${res.statusText}`);
  }

  const text = await res.text();

  const domains = normalizeUnique(text.split("\n"));

  const filePath = path.join(
    __dirname,
    "src",
    "data",
    "disposable-domains.json"
  );

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(domains, null, 2), "utf8");

  console.log(`Saved ${domains.length} disposable domains`);
}

// ----------------------------------
// Build Public Providers List
// ----------------------------------
async function buildPublicProviders() {
  const filePath = path.join(
    __dirname,
    "src",
    "data",
    "public-provider-domains.json"
  );

  const emailProviders = require("email-providers/common.json");

  assert(
    Array.isArray(emailProviders),
    "Public provider JSON must be an array"
  );

  const extraPublicProviders = ["zohomail.in"];

  const merged = normalizeUnique([...emailProviders, ...extraPublicProviders]);

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(merged, null, 2), "utf8");

  console.log(`Saved ${merged.length} public providers`);
}

// ----------------------------------
// RUN
// ----------------------------------
async function generate() {
  await buildDisposableDomains();
  await buildPublicProviders();
}

generate().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
