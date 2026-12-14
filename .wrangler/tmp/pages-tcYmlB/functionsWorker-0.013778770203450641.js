var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// ../src/lib/seo/uniqueTokens.ts
var MAX_KEYWORD_DENSITY = 0.025;
var MIN_INDEXABLE_WORDS = 1700;
var CANONICAL_WORDS = {
  json: "JSON",
  sql: "SQL",
  css: "CSS",
  html: "HTML",
  url: "URL",
  urls: "URLs",
  uri: "URI",
  uuid: "UUID",
  uuids: "UUIDs",
  jwt: "JWT",
  jwts: "JWTs",
  api: "API",
  apis: "APIs",
  xss: "XSS",
  csrf: "CSRF",
  id: "ID",
  ids: "IDs",
  ts: "TypeScript",
  http: "HTTP",
  https: "HTTPS",
  csv: "CSV",
  xml: "XML",
  yaml: "YAML",
  pii: "PII",
  ci: "CI",
  cd: "CD",
  pr: "PR",
  prs: "PRs",
  utf: "UTF",
  ascii: "ASCII",
  typescript: "TypeScript",
  javascript: "JavaScript",
  markdown: "Markdown",
  unicode: "Unicode",
  base64: "Base64",
  sha256: "SHA-256",
  qa: "QA",
  sre: "SRE",
  dba: "DBA",
  devops: "DevOps",
  ui: "UI",
  ux: "UX",
  cli: "CLI",
  os: "OS",
  aws: "AWS",
  dns: "DNS",
  tls: "TLS",
  seo: "SEO",
  hmac: "HMAC",
  kdf: "KDF",
  nan: "NaN",
  dr: "DR"
};
var STEM_ALIASES = {
  validate: "valid",
  validation: "valid",
  validating: "valid",
  validated: "valid",
  validator: "valid",
  format: "format",
  formatter: "format",
  formatting: "format",
  formatted: "format",
  formats: "format",
  encode: "encod",
  encoding: "encod",
  encoded: "encod",
  encoder: "encod",
  encodings: "encod",
  decode: "decod",
  decoding: "decod",
  decoded: "decod",
  decoder: "decod",
  generate: "generat",
  generator: "generat",
  generating: "generat",
  generation: "generat",
  generated: "generat",
  convert: "convert",
  conversion: "convert",
  converting: "convert",
  converted: "convert",
  minify: "minif",
  minifier: "minif",
  minifying: "minif",
  minification: "minif",
  minified: "minif",
  parse: "pars",
  parser: "pars",
  parsing: "pars",
  parsed: "pars",
  inspect: "inspect",
  inspection: "inspect",
  inspecting: "inspect",
  inspected: "inspect",
  compare: "compar",
  comparison: "compar",
  comparing: "compar",
  compared: "compar",
  normalize: "normal",
  normalise: "normal",
  normalisation: "normal",
  normalization: "normal",
  normalizing: "normal",
  normalised: "normal",
  verify: "verif",
  verification: "verif",
  verifying: "verif",
  verified: "verif",
  sanitize: "sanit",
  sanitise: "sanit",
  sanitizing: "sanit",
  sanitising: "sanit",
  sanitization: "sanit",
  sanitisation: "sanit",
  hash: "hash",
  hashing: "hash",
  hashed: "hash",
  hasher: "hash",
  preview: "preview",
  previewing: "preview",
  transform: "transform",
  transformation: "transform",
  transforming: "transform",
  rotate: "rotat",
  rotation: "rotat",
  rotating: "rotat",
  rotated: "rotat",
  aggregate: "aggreg",
  aggregation: "aggreg",
  aggregating: "aggreg",
  aggregated: "aggreg"
};
var POLICY_STOPWORDS = /* @__PURE__ */ new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "but",
  "to",
  "of",
  "in",
  "on",
  "for",
  "with",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "it",
  "its",
  "this",
  "that",
  "these",
  "those",
  "as",
  "at",
  "by",
  "from",
  "into",
  "your",
  "you",
  "we",
  "our",
  "their",
  "they",
  "can",
  "will",
  "not",
  "no",
  "if",
  "than",
  "then",
  "so",
  "such",
  "each",
  "more",
  "most",
  "some",
  "any",
  "all",
  "when",
  "how",
  "what",
  "why",
  "which",
  "who",
  "do",
  "does",
  "did",
  "have",
  "has",
  "had",
  "i",
  "us",
  "about",
  "also",
  "use",
  "using",
  "used",
  "per",
  "via",
  "after",
  "before",
  "during",
  "under",
  "across",
  "versus",
  "beside",
  "inside",
  "without",
  "ahead",
  "next",
  "upon",
  "among",
  "against",
  "within",
  "between"
]);
function canonicalPart(part) {
  if (!part) return part;
  const bare = part.replace(/[^a-zA-Z0-9]/g, "");
  const fixed = CANONICAL_WORDS[bare.toLowerCase()];
  if (!fixed) return part;
  return part.replace(bare, fixed);
}
__name(canonicalPart, "canonicalPart");
function recanonicalizeToken(token) {
  return token.split(/([/,_]+)/).map((piece) => {
    if (/^[/,_]+$/.test(piece)) return piece;
    return piece.split("-").map((part) => canonicalPart(part)).join("-");
  }).join("");
}
__name(recanonicalizeToken, "recanonicalizeToken");
function stemWord(word) {
  const lower = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!lower) return "";
  if (STEM_ALIASES[lower]) return STEM_ALIASES[lower];
  return lower;
}
__name(stemWord, "stemWord");
function contentStems(token) {
  const core = token.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "");
  if (!core) return [];
  return core.split(/[^A-Za-z0-9]+/).map((part) => stemWord(part)).filter((part) => part.length > 1);
}
__name(contentStems, "contentStems");
function isOwnerClause(token) {
  return /^\([^)]+\)$/.test(token);
}
__name(isOwnerClause, "isOwnerClause");
function isStopwordToken(token) {
  const core = token.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "").toLowerCase();
  return POLICY_STOPWORDS.has(core);
}
__name(isStopwordToken, "isStopwordToken");
function tidyPhrase(value) {
  return value.replace(/\s+/g, " ").replace(/\s+,/g, ",").replace(/\s+:/g, ":").replace(/,\s*,/g, ",").replace(/\s+—\s+/g, " \u2014 ").replace(/^[,;:.–—\s]+|[,;:\s]+$/g, "").trim();
}
__name(tidyPhrase, "tidyPhrase");
function filterTokens(text) {
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  const seen = /* @__PURE__ */ new Set();
  const kept = [];
  const dropped = [];
  for (const raw of tokens) {
    if (isOwnerClause(raw)) {
      kept.push(raw);
      continue;
    }
    if (isStopwordToken(raw)) {
      kept.push(recanonicalizeToken(raw));
      continue;
    }
    const stems = contentStems(raw);
    const duplicate = stems.length > 0 && stems.every((stem) => seen.has(stem));
    if (duplicate) {
      dropped.push(raw);
      continue;
    }
    for (const stem of stems) seen.add(stem);
    kept.push(recanonicalizeToken(raw));
  }
  return { kept, dropped };
}
__name(filterTokens, "filterTokens");
function uniqueTokens(text) {
  if (!text) return "";
  return tidyPhrase(filterTokens(text).kept.join(" "));
}
__name(uniqueTokens, "uniqueTokens");
function droppedDuplicateTokens(text) {
  return filterTokens(text).dropped;
}
__name(droppedDuplicateTokens, "droppedDuplicateTokens");
function hasDuplicateContentTokens(text) {
  return droppedDuplicateTokens(text).length > 0;
}
__name(hasDuplicateContentTokens, "hasDuplicateContentTokens");
var TOKEN_ATOM_CACHE = /* @__PURE__ */ new Map();
function tokenAtom(value) {
  const cached = TOKEN_ATOM_CACHE.get(value);
  if (cached !== void 0) return cached;
  const unique = uniqueTokens(value);
  const atom = unique.replace(/\s+/g, "-").replace(/[^A-Za-z0-9+/.-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  const resolved = atom || uniqueTokens(value.replace(/\s+/g, "-"));
  TOKEN_ATOM_CACHE.set(value, resolved);
  return resolved;
}
__name(tokenAtom, "tokenAtom");
function maxKeywordHits(wordCount) {
  return Math.max(1, Math.floor(wordCount * MAX_KEYWORD_DENSITY));
}
__name(maxKeywordHits, "maxKeywordHits");
function topKeywordDensity(text) {
  const words = (text.match(/[A-Za-z][A-Za-z0-9'-]*/g) || []).map((word) => word.toLowerCase()).filter((word) => {
    if (word.length < 2 || POLICY_STOPWORDS.has(word)) return false;
    if ((word.match(/-/g) || []).length >= 2) return false;
    return true;
  });
  const freq = /* @__PURE__ */ new Map();
  for (const word of words) freq.set(word, (freq.get(word) || 0) + 1);
  let topWord = "";
  let topCount = 0;
  for (const [word, count] of Array.from(freq.entries())) {
    if (count > topCount) {
      topWord = word;
      topCount = count;
    }
  }
  const total = words.length || 1;
  return {
    word: topWord,
    count: topCount,
    density: topCount / total,
    words: total
  };
}
__name(topKeywordDensity, "topKeywordDensity");

// ../src/lib/seo/seoRules.ts
var TRAILING_CONJUNCTIONS = [" in", " of", " with", " via"];
function metaEndsWithTrailingConjunction(meta) {
  const stripped = meta.trim().replace(/[.,;:—–-]+$/u, "").trimEnd();
  const lower = stripped.toLowerCase();
  return TRAILING_CONJUNCTIONS.some((tail) => lower.endsWith(tail));
}
__name(metaEndsWithTrailingConjunction, "metaEndsWithTrailingConjunction");

// ../src/lib/programmatic/corpusGeometry.ts
var URLS_PER_SITEMAP = 5e4;
var CLUSTERS = [
  ["json", ["json-formatter", "json-to-typescript"], ["validate-json", "format-json", "inspect-json-structure", "convert-json-to-types", "compare-json-objects", "transform-json-keys", "extract-json-values", "merge-json-data", "flatten-nested-json", "detect-json-syntax-errors", "generate-json-schema", "minify-json-payload"]],
  ["encoding", ["base64-encode-decode", "url-encode-decode", "html-entity-encode-decode"], ["encode-data", "decode-data", "fix-encoding-bugs", "convert-character-sets", "handle-unicode-text", "escape-special-characters", "troubleshoot-encoding-mismatch", "batch-encode-values", "decode-nested-encodings", "verify-encoding-roundtrip", "convert-binary-to-text", "normalize-encoded-output"]],
  ["security", ["hash-generator", "uuid-generator", "jwt-decoder"], ["generate-identifiers", "verify-tokens", "inspect-signatures", "audit-token-expiry", "hash-sensitive-data", "generate-secure-keys", "validate-jwt-claims", "compare-security-hashes", "detect-token-tampering", "rotate-unique-identifiers", "analyze-token-payload", "verify-data-integrity"]],
  ["text", ["text-case-converter", "diff-checker", "regex-tester"], ["normalize-text", "compare-versions", "test-regex", "find-and-replace-patterns", "extract-text-segments", "convert-text-case", "analyze-text-differences", "build-regex-patterns", "validate-input-format", "clean-up-whitespace", "split-text-by-delimiter", "match-complex-patterns"]],
  ["formatting", ["sql-formatter", "css-minifier", "markdown-preview"], ["format-sql", "minify-assets", "preview-markdown", "indent-nested-code", "optimize-css-output", "validate-markdown-syntax", "beautify-query-strings", "restructure-code-blocks", "standardize-sql-style", "compress-stylesheet", "render-documentation", "align-code-formatting"]],
  ["api", ["json-formatter", "jwt-decoder", "url-encode-decode"], ["design-api-schema", "validate-api-response", "construct-query-string", "authenticate-api-request", "parse-webhook-payload", "debug-api-error", "format-api-documentation", "test-api-endpoint", "normalize-api-data", "optimize-api-payload", "version-api-response", "secure-api-communication"]],
  ["data", ["json-to-typescript", "base64-encode-decode", "hash-generator"], ["transform-data-format", "generate-data-models", "hash-data-for-storage", "encode-binary-data", "create-data-fingerprint", "validate-data-integrity", "serialize-complex-objects", "migrate-data-schema", "anonymize-sensitive-fields", "aggregate-data-records", "generate-unique-identifiers", "normalize-data-structure"]],
  ["debugging", ["diff-checker", "regex-tester", "json-formatter"], ["compare-config-files", "trace-data-flow", "isolate-parsing-error", "identify-format-change", "debug-regex-match", "verify-output-format", "analyze-log-patterns", "pinpoint-encoding-issue", "detect-schema-drift", "validate-transform-output", "reproduce-formatting-bug", "check-data-consistency"]],
  ["automation", ["cron-helper", "regex-tester", "uuid-generator"], ["schedule-recurring-task", "extract-log-data", "generate-batch-ids", "parse-automation-output", "validate-cron-schedule", "build-extraction-pattern", "create-unique-job-ids", "monitor-scheduled-tasks", "automate-data-extraction", "filter-event-streams", "tag-automated-processes", "configure-periodic-cleanup"]],
  ["web", ["html-entity-encode-decode", "css-minifier", "markdown-preview"], ["sanitize-html-input", "optimize-css-bundle", "preview-content-markup", "encode-url-parameters", "protect-against-xss", "minify-stylesheet", "render-dynamic-content", "escape-template-variables", "compress-web-assets", "validate-markup-output", "format-rich-text", "secure-form-data"]]
];
var AUDIENCES = ["backend-engineer", "frontend-developer", "fullstack-developer", "api-consumer", "integration-engineer", "security-conscious-developer", "ops-engineer", "devops-engineer", "technical-writer", "data-engineer", "mobile-developer", "qa-engineer", "site-reliability-engineer", "database-administrator", "cloud-architect", "performance-engineer", "platform-engineer", "solution-architect", "tech-lead", "release-engineer"];
var TASKS = ["debug-production-issue", "prepare-api-response", "clean-up-payload", "sanitize-user-input", "prepare-query-parameters", "inspect-encoded-payload", "trace-request", "validate-auth-token", "review-config-change", "migrate-legacy-system", "prepare-deployment-artifact", "document-api-endpoint", "optimize-build-pipeline", "resolve-merge-conflict", "prepare-security-audit", "generate-test-fixtures"];
var MODIFIER_STYLES = ["without-installing-cli-tools", "directly-in-your-browser", "with-step-by-step-instructions", "with-safe-local-processing", "while-keeping-data-private", "for-quick-prototyping", "during-code-review", "as-part-of-ci-cd-pipeline", "with-automated-validation"];
var MODIFIER_CONTEXTS = ["for-time-sensitive-incidents", "for-team-onboarding", "for-audit-readiness", "for-cross-region-teams", "for-legacy-system-migrations", "for-large-enterprise-workflows", "for-api-contract-validation", "for-weekly-ops-routines", "for-compliance-reporting", "for-incident-postmortems", "for-capacity-planning", "for-release-management", "for-vendor-integration", "for-data-governance", "for-service-mesh-debugging", "for-cost-optimization", "for-performance-benchmarking", "for-disaster-recovery", "for-production-rollouts", "for-observability-pipelines"];
var MODIFIER_COUNT = MODIFIER_STYLES.length * MODIFIER_CONTEXTS.length;
var PER_PAIR = AUDIENCES.length * TASKS.length * MODIFIER_COUNT;
var PAIRS = CLUSTERS.flatMap(([cluster, tools, intents]) => tools.flatMap((tool) => intents.map((intent) => [cluster, tool, intent])));
var RAW_CORPUS_SIZE = PAIRS.length * PER_PAIR;
var TARGET_CORPUS_SIZE = 2e7;
var CORPUS_SIZE = TARGET_CORPUS_SIZE;
function pageForIndex(index) {
  if (!Number.isInteger(index) || index < 0 || index >= CORPUS_SIZE) return void 0;
  const pair = PAIRS[Math.floor(index / PER_PAIR)];
  if (!pair) return void 0;
  const remainder = index % PER_PAIR;
  const audience = AUDIENCES[Math.floor(remainder / (TASKS.length * MODIFIER_COUNT))];
  const withinAudience = remainder % (TASKS.length * MODIFIER_COUNT);
  const task = TASKS[Math.floor(withinAudience / MODIFIER_COUNT)];
  if (!audience || !task) return void 0;
  const modifier = withinAudience % MODIFIER_COUNT;
  const style = MODIFIER_STYLES[Math.floor(modifier / MODIFIER_CONTEXTS.length)];
  const context = MODIFIER_CONTEXTS[modifier % MODIFIER_CONTEXTS.length];
  const [cluster, tool, intent] = pair;
  const slug = `${cluster}-${intent}-${audience}-${task}-${tool}-${index}`;
  return { cluster, tool, intent, audience, task, style, context, modifier, slug, index };
}
__name(pageForIndex, "pageForIndex");
function indexForCombination(pairIndex, audienceIndex, taskIndex, modifier) {
  return pairIndex * PER_PAIR + audienceIndex * TASKS.length * MODIFIER_COUNT + taskIndex * MODIFIER_COUNT + modifier;
}
__name(indexForCombination, "indexForCombination");
function stableHash(input) {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
__name(stableHash, "stableHash");
function resolvePageForSlug(slug) {
  const suffix = slug.match(/-(\d+)$/);
  if (!suffix) return void 0;
  const page = pageForIndex(Number(suffix[1]));
  return page?.slug === slug ? page : void 0;
}
__name(resolvePageForSlug, "resolvePageForSlug");

// ../src/lib/seo/factoryIdentity.ts
var TITLE_MAX = 66;
var CANONICAL_WORDS2 = {
  json: "JSON",
  sql: "SQL",
  css: "CSS",
  html: "HTML",
  url: "URL",
  urls: "URLs",
  uri: "URI",
  uuid: "UUID",
  uuids: "UUIDs",
  jwt: "JWT",
  jwts: "JWTs",
  api: "API",
  apis: "APIs",
  xss: "XSS",
  csrf: "CSRF",
  id: "ID",
  ids: "IDs",
  ts: "TypeScript",
  http: "HTTP",
  https: "HTTPS",
  csv: "CSV",
  xml: "XML",
  yaml: "YAML",
  pii: "PII",
  ci: "CI",
  cd: "CD",
  pr: "PR",
  prs: "PRs",
  utf: "UTF",
  ascii: "ASCII",
  typescript: "TypeScript",
  javascript: "JavaScript",
  markdown: "Markdown",
  unicode: "Unicode",
  base64: "Base64",
  sha256: "SHA-256",
  qa: "QA",
  sre: "SRE",
  dba: "DBA",
  devops: "DevOps",
  ui: "UI",
  ux: "UX",
  cli: "CLI",
  os: "OS",
  aws: "AWS",
  dns: "DNS",
  tls: "TLS",
  seo: "SEO",
  hmac: "HMAC",
  kdf: "KDF",
  nan: "NaN",
  dr: "DR"
};
var COMPOUND_MODIFIERS = [
  [/\bsecurity conscious\b/g, "security-conscious"],
  [/\btime sensitive\b/g, "time-sensitive"],
  [/\bcross region\b/g, "cross-region"],
  [/\bstep by step\b/g, "step-by-step"],
  [/\bend to end\b/g, "end-to-end"],
  [/\bno install\b/g, "no-install"],
  [/\bround trip\b/g, "round-trip"]
];
function identityLabel(value) {
  const spaced = value.replace(/-/g, " ").split(" ").map((word) => {
    if (!word) return word;
    const bare = word.replace(/[^a-zA-Z0-9]/g, "");
    const fixed = CANONICAL_WORDS2[bare.toLowerCase()];
    if (!fixed) return word;
    return word.replace(bare, fixed);
  }).join(" ");
  return COMPOUND_MODIFIERS.reduce((text, [pattern, fixed]) => text.replace(pattern, fixed), spaced);
}
__name(identityLabel, "identityLabel");
var TOOL_NAMES = {
  "json-formatter": "JSON Formatter",
  "json-to-typescript": "JSON to TypeScript",
  "base64-encode-decode": "Base64 Encoder / Decoder",
  "url-encode-decode": "URL Encoder / Decoder",
  "html-entity-encode-decode": "HTML Entity Encoder / Decoder",
  "hash-generator": "Hash Generator",
  "uuid-generator": "UUID Generator",
  "jwt-decoder": "JWT Decoder",
  "text-case-converter": "Text Case Converter",
  "diff-checker": "Diff Checker",
  "regex-tester": "Regex Tester",
  "sql-formatter": "SQL Formatter",
  "css-minifier": "CSS Minifier",
  "markdown-preview": "Markdown Preview",
  "cron-helper": "Cron Helper"
};
function identityToolName(slug) {
  return TOOL_NAMES[slug] ?? identityLabel(slug);
}
__name(identityToolName, "identityToolName");
var TOOL_MICRO = {
  "json-formatter": "JSON",
  "json-to-typescript": "JSON to TS",
  "base64-encode-decode": "Base64",
  "url-encode-decode": "URL codec",
  "html-entity-encode-decode": "HTML escape",
  "hash-generator": "hashing",
  "uuid-generator": "UUID",
  "jwt-decoder": "JWT",
  "text-case-converter": "text case",
  "diff-checker": "diffing",
  "regex-tester": "regex",
  "sql-formatter": "SQL",
  "css-minifier": "CSS",
  "markdown-preview": "Markdown",
  "cron-helper": "cron"
};
var TOOL_TINY = {
  "json-formatter": "JSON",
  "json-to-typescript": "TS types",
  "base64-encode-decode": "Base64",
  "url-encode-decode": "URL",
  "html-entity-encode-decode": "HTML",
  "hash-generator": "hashing",
  "uuid-generator": "UUID",
  "jwt-decoder": "JWT",
  "text-case-converter": "casing",
  "diff-checker": "diffing",
  "regex-tester": "regex",
  "sql-formatter": "SQL",
  "css-minifier": "CSS",
  "markdown-preview": "Markdown",
  "cron-helper": "cron"
};
var IDENTITY_TOOL = {
  "json-formatter": "fmt",
  "json-to-typescript": "iface",
  "base64-encode-decode": "b64",
  "url-encode-decode": "codec",
  "html-entity-encode-decode": "ents",
  "hash-generator": "digest",
  "uuid-generator": "guid",
  "jwt-decoder": "jose",
  "text-case-converter": "caps",
  "diff-checker": "delta",
  "regex-tester": "rx",
  "sql-formatter": "dml",
  "css-minifier": "sheet",
  "markdown-preview": "md",
  "cron-helper": "sched"
};
var AUDIENCE_MICRO = {
  "backend-engineer": "backend",
  "frontend-developer": "frontend",
  "fullstack-developer": "fullstack",
  "api-consumer": "API teams",
  "integration-engineer": "integrators",
  "security-conscious-developer": "security",
  "ops-engineer": "ops",
  "devops-engineer": "DevOps",
  "technical-writer": "docs teams",
  "data-engineer": "data teams",
  "mobile-developer": "mobile",
  "qa-engineer": "QA",
  "site-reliability-engineer": "SRE",
  "database-administrator": "DBA",
  "cloud-architect": "cloud",
  "performance-engineer": "perf",
  "platform-engineer": "platform",
  "solution-architect": "architects",
  "tech-lead": "tech leads",
  "release-engineer": "releng"
};
var AUDIENCE_TINY = {
  "backend-engineer": "backend",
  "frontend-developer": "frontend",
  "fullstack-developer": "fullstack",
  "api-consumer": "API teams",
  "integration-engineer": "systems",
  "security-conscious-developer": "security",
  "ops-engineer": "ops",
  "devops-engineer": "DevOps",
  "technical-writer": "docs",
  "data-engineer": "data",
  "mobile-developer": "mobile",
  "qa-engineer": "QA",
  "site-reliability-engineer": "SRE",
  "database-administrator": "DBA",
  "cloud-architect": "cloud",
  "performance-engineer": "perf",
  "platform-engineer": "platform",
  "solution-architect": "architect",
  "tech-lead": "leads",
  "release-engineer": "releng"
};
var TASK_PHRASE = {
  "debug-production-issue": "production debugging",
  "prepare-api-response": "wire-body prep",
  "clean-up-payload": "payload clean-up",
  "sanitize-user-input": "user input safety",
  "prepare-query-parameters": "query parameter prep",
  "inspect-encoded-payload": "encoded payload review",
  "trace-request": "request tracing",
  "validate-auth-token": "auth token checks",
  "review-config-change": "config change review",
  "migrate-legacy-system": "legacy migration",
  "prepare-deployment-artifact": "artifact packaging",
  "document-api-endpoint": "endpoint documentation",
  "optimize-build-pipeline": "build optimisation",
  "resolve-merge-conflict": "merge resolution",
  "prepare-security-audit": "control audit prep",
  "generate-test-fixtures": "test fixture design"
};
var TASK_MICRO = {
  "debug-production-issue": "prod debugging",
  "prepare-api-response": "wire bodies",
  "clean-up-payload": "payload prep",
  "sanitize-user-input": "input safety",
  "prepare-query-parameters": "query params",
  "inspect-encoded-payload": "encoded data",
  "trace-request": "tracing",
  "validate-auth-token": "auth tokens",
  "review-config-change": "config review",
  "migrate-legacy-system": "migrations",
  "prepare-deployment-artifact": "ship prep",
  "document-api-endpoint": "spec write",
  "optimize-build-pipeline": "build speed",
  "resolve-merge-conflict": "merge fixes",
  "prepare-security-audit": "audit prep",
  "generate-test-fixtures": "test data"
};
var TASK_TINY = {
  "debug-production-issue": "prod bugs",
  "prepare-api-response": "wire-out",
  "clean-up-payload": "payloads",
  "sanitize-user-input": "input",
  "prepare-query-parameters": "params",
  "inspect-encoded-payload": "encoding",
  "trace-request": "traces",
  "validate-auth-token": "tokens",
  "review-config-change": "config",
  "migrate-legacy-system": "legacy",
  "prepare-deployment-artifact": "artifacts",
  "document-api-endpoint": "spec",
  "optimize-build-pipeline": "builds",
  "resolve-merge-conflict": "merges",
  "prepare-security-audit": "audits",
  "generate-test-fixtures": "fixtures"
};
var STYLE_IDENTITY = {
  "without-installing-cli-tools": { micro: "no CLI", tiny: "no CLI" },
  "directly-in-your-browser": { micro: "in-browser", tiny: "browser" },
  "with-step-by-step-instructions": { micro: "stepwise", tiny: "step" },
  "with-safe-local-processing": { micro: "local-only", tiny: "local" },
  "while-keeping-data-private": { micro: "private", tiny: "private" },
  "for-quick-prototyping": { micro: "prototyping", tiny: "draft" },
  "during-code-review": { micro: "in code review", tiny: "review" },
  "as-part-of-ci-cd-pipeline": { micro: "in CI/CD", tiny: "CI/CD" },
  "with-automated-validation": { micro: "auto-validated", tiny: "checked" }
};
var CONTEXT_IDENTITY = {
  "for-time-sensitive-incidents": { micro: "incidents", tiny: "incident" },
  "for-team-onboarding": { micro: "onboarding", tiny: "joiners" },
  "for-audit-readiness": { micro: "audits", tiny: "audits" },
  "for-cross-region-teams": { micro: "global teams", tiny: "global" },
  "for-legacy-system-migrations": { micro: "legacy moves", tiny: "legacy" },
  "for-large-enterprise-workflows": { micro: "enterprise", tiny: "scale" },
  "for-api-contract-validation": { micro: "API contracts", tiny: "API spec" },
  "for-weekly-ops-routines": { micro: "weekly ops", tiny: "weekly" },
  "for-compliance-reporting": { micro: "compliance", tiny: "policy" },
  "for-incident-postmortems": { micro: "postmortems", tiny: "retro" },
  "for-capacity-planning": { micro: "capacity", tiny: "capacity" },
  "for-release-management": { micro: "cutover", tiny: "cutover" },
  "for-vendor-integration": { micro: "vendor work", tiny: "vendors" },
  "for-data-governance": { micro: "governance", tiny: "lineage" },
  "for-service-mesh-debugging": { micro: "mesh debug", tiny: "mesh" },
  "for-cost-optimization": { micro: "cost control", tiny: "cost" },
  "for-performance-benchmarking": { micro: "benchmarks", tiny: "bench" },
  "for-disaster-recovery": { micro: "DR drills", tiny: "DR" },
  "for-production-rollouts": { micro: "rollouts", tiny: "rollouts" },
  "for-observability-pipelines": { micro: "observability", tiny: "logs" }
};
var DEFAULT_STYLE_IDENTITY = { micro: "in-browser", tiny: "browser" };
var DEFAULT_CONTEXT_IDENTITY = { micro: "daily work", tiny: "daily" };
function styleIdentity(style) {
  return STYLE_IDENTITY[style] ?? DEFAULT_STYLE_IDENTITY;
}
__name(styleIdentity, "styleIdentity");
function contextIdentity(context) {
  return CONTEXT_IDENTITY[context] ?? DEFAULT_CONTEXT_IDENTITY;
}
__name(contextIdentity, "contextIdentity");
var INTENT_MICRO_OVERRIDES = {
  "find-and-replace-patterns": "find and replace",
  "detect-json-syntax-errors": "syntax errors",
  "convert-json-to-types": "JSON to types",
  "generate-unique-identifiers": "unique IDs",
  "rotate-unique-identifiers": "ID rotation",
  "generate-identifiers": "ID generation",
  "anonymize-sensitive-fields": "field anonymising",
  "format-api-documentation": "API doc format",
  "authenticate-api-request": "request auth",
  "secure-api-communication": "secure transport",
  "escape-template-variables": "template escaping",
  "escape-special-characters": "char escaping",
  "serialize-complex-objects": "serialising",
  "configure-periodic-cleanup": "periodic cleanup",
  "automate-data-extraction": "data extraction",
  "monitor-scheduled-tasks": "job monitoring",
  "validate-transform-output": "transform output",
  "reproduce-formatting-bug": "formatting bugs",
  "troubleshoot-encoding-mismatch": "encoding mismatch",
  "normalize-encoded-output": "encoded output",
  "compare-security-hashes": "hash comparison",
  "validate-markdown-syntax": "Markdown syntax",
  "restructure-code-blocks": "code block layout",
  "standardize-sql-style": "SQL style",
  "normalize-data-structure": "data structure",
  "check-data-consistency": "data consistency",
  "validate-data-integrity": "data integrity",
  "verify-data-integrity": "integrity checks",
  "inspect-json-structure": "JSON structure",
  "protect-against-xss": "XSS protection",
  "render-dynamic-content": "dynamic content",
  "preview-content-markup": "markup preview",
  "compress-web-assets": "asset compression",
  "optimize-css-output": "CSS output",
  "optimize-css-bundle": "CSS bundles",
  "beautify-query-strings": "query formatting",
  "align-code-formatting": "code alignment",
  "convert-character-sets": "character sets",
  "handle-unicode-text": "Unicode text",
  "decode-nested-encodings": "nested encodings",
  "verify-encoding-roundtrip": "roundtrip check",
  "analyze-text-differences": "text differences",
  "split-text-by-delimiter": "text splitting",
  "match-complex-patterns": "complex patterns",
  "extract-text-segments": "text extraction",
  "identify-format-change": "format changes",
  "pinpoint-encoding-issue": "encoding issues",
  "analyze-log-patterns": "log patterns",
  "build-extraction-pattern": "extraction rules",
  "filter-event-streams": "event filtering",
  "tag-automated-processes": "process tagging",
  "schedule-recurring-task": "recurring jobs",
  "validate-cron-schedule": "cron schedules",
  "create-unique-job-ids": "unique job IDs",
  "generate-batch-ids": "batch IDs",
  "parse-automation-output": "automation output",
  "extract-log-data": "log extraction",
  "aggregate-data-records": "aggregation",
  "migrate-data-schema": "schema migration",
  "create-data-fingerprint": "data fingerprints",
  "generate-data-models": "data models",
  "transform-data-format": "format conversion",
  "hash-data-for-storage": "storage hashing",
  "encode-binary-data": "binary encoding",
  "detect-schema-drift": "schema drift",
  "compare-config-files": "config comparison",
  "isolate-parsing-error": "parsing errors",
  "debug-regex-match": "regex matches",
  "verify-output-format": "output format",
  "trace-data-flow": "data flow",
  "design-api-schema": "API schema design",
  "validate-api-response": "API responses",
  "construct-query-string": "query strings",
  "parse-webhook-payload": "webhook payloads",
  "debug-api-error": "API errors",
  "test-api-endpoint": "endpoint testing",
  "normalize-api-data": "API data shape",
  "optimize-api-payload": "payload size",
  "version-api-response": "API versioning",
  "audit-token-expiry": "token expiry",
  "hash-sensitive-data": "sensitive data",
  "generate-secure-keys": "secure keys",
  "validate-jwt-claims": "JWT claims",
  "detect-token-tampering": "token tampering",
  "analyze-token-payload": "token payloads",
  "inspect-signatures": "signatures",
  "verify-tokens": "token checks",
  "clean-up-whitespace": "whitespace",
  "build-regex-patterns": "regex patterns",
  "validate-input-format": "input format",
  "convert-text-case": "text case",
  "compare-versions": "version diffs",
  "normalize-text": "text normalising",
  "test-regex": "regex testing",
  "flatten-nested-json": "nested JSON",
  "generate-json-schema": "JSON schema",
  "minify-json-payload": "JSON minifying",
  "merge-json-data": "JSON merging",
  "extract-json-values": "JSON values",
  "transform-json-keys": "JSON keys",
  "compare-json-objects": "JSON comparison",
  "validate-json": "JSON validation",
  "format-json": "JSON formatting",
  "encode-data": "data encoding",
  "decode-data": "data decoding",
  "fix-encoding-bugs": "encoding bugs",
  "batch-encode-values": "batch encoding",
  "convert-binary-to-text": "binary to text",
  "sanitize-html-input": "HTML sanitising",
  "minify-stylesheet": "CSS minifying",
  "validate-markup-output": "markup output",
  "format-rich-text": "rich text",
  "secure-form-data": "form data safety",
  "encode-url-parameters": "URL parameters",
  "render-documentation": "doc rendering",
  "compress-stylesheet": "stylesheet size",
  "indent-nested-code": "indentation",
  "format-sql": "SQL formatting",
  "minify-assets": "asset minifying",
  "preview-markdown": "Markdown preview"
};
function intentMicro(intent) {
  const override = INTENT_MICRO_OVERRIDES[intent];
  if (override) return override;
  const words = intent.split("-");
  return words.length >= 3 ? words.slice(1).join(" ") : words.join(" ");
}
__name(intentMicro, "intentMicro");
var SHORTENING_PLANS = [
  { tiers: [0, 0, 0, 0, 0, 0] },
  { tiers: [1, 0, 0, 0, 0, 0] },
  { tiers: [1, 1, 0, 0, 0, 0] },
  { tiers: [1, 1, 0, 1, 0, 0] },
  { tiers: [1, 1, 1, 1, 0, 0] },
  { tiers: [1, 1, 1, 2, 0, 0] },
  { tiers: [1, 1, 2, 2, 0, 0] },
  { tiers: [1, 1, 2, 2, 1, 0] },
  { tiers: [1, 1, 2, 2, 1, 1] },
  { tiers: [1, 2, 2, 2, 1, 1] },
  { tiers: [1, 2, 2, 2, 1, 1] }
];
function identityFormsFor(page) {
  const style = styleIdentity(page.style);
  const context = contextIdentity(page.context);
  return {
    intent: [identityLabel(page.intent), intentMicro(page.intent)],
    tool: [identityToolName(page.tool), TOOL_MICRO[page.tool] ?? identityToolName(page.tool), TOOL_TINY[page.tool] ?? identityToolName(page.tool)],
    audience: [identityLabel(page.audience), AUDIENCE_MICRO[page.audience] ?? identityLabel(page.audience), AUDIENCE_TINY[page.audience] ?? identityLabel(page.audience)],
    task: [
      TASK_PHRASE[page.task] ?? identityLabel(page.task),
      TASK_MICRO[page.task] ?? identityLabel(page.task),
      TASK_TINY[page.task] ?? identityLabel(page.task)
    ],
    style: [style.micro, style.tiny],
    context: [context.micro, context.tiny]
  };
}
__name(identityFormsFor, "identityFormsFor");
function identityAtoms(page, forms, tiers) {
  const [i, , a, k, s, c] = tiers;
  const job = tokenAtom(forms.intent[i]);
  const audience = tokenAtom(forms.audience[a]);
  const task = tokenAtom(forms.task[k]);
  const setting = `${tokenAtom(forms.style[s])}-${tokenAtom(forms.context[c])}`;
  const tool = `via-${tokenAtom(IDENTITY_TOOL[page.tool] ?? forms.tool[2] ?? page.tool)}`;
  return [job, audience, task, setting, tool];
}
__name(identityAtoms, "identityAtoms");
function assembleIdentityLine(atoms) {
  const [job, audience, task, setting, tool] = atoms;
  const jobShown = job.charAt(0).toUpperCase() + job.slice(1);
  return uniqueTokens(`${jobShown}: ${audience} ${task} ${setting} ${tool}`);
}
__name(assembleIdentityLine, "assembleIdentityLine");
function keepsFiveAtoms(line) {
  return line.trim().split(/\s+/).filter(Boolean).length === 5;
}
__name(keepsFiveAtoms, "keepsFiveAtoms");
function buildFiveAtomTitle(page) {
  const forms = identityFormsFor(page);
  let fitFive = "";
  let fitAny = "";
  let last = "";
  for (const { tiers } of SHORTENING_PLANS) {
    last = assembleIdentityLine(identityAtoms(page, forms, tiers));
    if (last.length > TITLE_MAX) continue;
    if (!fitAny) fitAny = last;
    if (!fitFive && keepsFiveAtoms(last)) fitFive = last;
  }
  if (fitFive) return fitFive;
  if (fitAny) return fitAny;
  if (last.length > TITLE_MAX) {
    const cut = last.slice(0, TITLE_MAX);
    const at = cut.lastIndexOf(" ");
    return uniqueTokens((at >= 40 ? cut.slice(0, at) : cut).replace(/[\s,;:.–—-]+$/, ""));
  }
  return last;
}
__name(buildFiveAtomTitle, "buildFiveAtomTitle");

// _lib/embeddedRamp.ts
var EMBEDDED_RAMP_LEVEL = 5;

// _lib/language.ts
var CANONICAL_WORDS3 = {
  json: "JSON",
  sql: "SQL",
  css: "CSS",
  html: "HTML",
  url: "URL",
  urls: "URLs",
  uri: "URI",
  uuid: "UUID",
  uuids: "UUIDs",
  jwt: "JWT",
  jwts: "JWTs",
  api: "API",
  apis: "APIs",
  xss: "XSS",
  csrf: "CSRF",
  id: "ID",
  ids: "IDs",
  ts: "TypeScript",
  http: "HTTP",
  https: "HTTPS",
  csv: "CSV",
  xml: "XML",
  yaml: "YAML",
  pii: "PII",
  ci: "CI",
  cd: "CD",
  pr: "PR",
  prs: "PRs",
  dm: "DM",
  utf: "UTF",
  ascii: "ASCII",
  typescript: "TypeScript",
  javascript: "JavaScript",
  markdown: "Markdown",
  unicode: "Unicode",
  base64: "Base64",
  sha256: "SHA-256",
  qa: "QA",
  sre: "SRE",
  dba: "DBA",
  devops: "DevOps",
  ui: "UI",
  ux: "UX",
  cli: "CLI",
  os: "OS",
  aws: "AWS",
  dns: "DNS",
  tls: "TLS",
  seo: "SEO",
  hmac: "HMAC",
  kdf: "KDF",
  nan: "NaN"
};
var COMPOUND_MODIFIERS2 = [
  [/\bsecurity conscious\b/g, "security-conscious"],
  [/\btime sensitive\b/g, "time-sensitive"],
  [/\bcross region\b/g, "cross-region"],
  [/\bstep by step\b/g, "step-by-step"],
  [/\bend to end\b/g, "end-to-end"],
  [/\bno install\b/g, "no-install"],
  [/\bround trip\b/g, "round-trip"]
];
function prose(value) {
  const spaced = value.replace(/-/g, " ").split(" ").map((word) => canonical(word)).join(" ");
  return COMPOUND_MODIFIERS2.reduce((text, [pattern, fixed]) => text.replace(pattern, fixed), spaced);
}
__name(prose, "prose");
function canonical(word) {
  if (!word) return word;
  const bare = word.replace(/[^a-zA-Z0-9]/g, "");
  const fixed = CANONICAL_WORDS3[bare.toLowerCase()];
  if (!fixed) return word;
  return word.replace(bare, fixed);
}
__name(canonical, "canonical");
function titleCase(value) {
  return prose(value).split(" ").map((word) => CANONICAL_WORDS3[word.toLowerCase()] ? word : word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
__name(titleCase, "titleCase");
function sentence(value) {
  if (!value) return value;
  const [first] = value.split(" ");
  if (first && CANONICAL_WORDS3[first.toLowerCase()] === first) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
__name(sentence, "sentence");
function pluralRole(value) {
  const label2 = prose(value);
  if (/(s|x|z|ch|sh)$/i.test(label2)) return `${label2}es`;
  if (/[^aeiou]y$/i.test(label2)) return `${label2.slice(0, -1)}ies`;
  return `${label2}s`;
}
__name(pluralRole, "pluralRole");
var VOWEL_SOUND_LETTERS = /* @__PURE__ */ new Set(["A", "E", "F", "H", "I", "L", "M", "N", "O", "R", "S", "X"]);
var SPOKEN_AS_WORD = /* @__PURE__ */ new Set(["SQL", "JSON", "YAML", "SASS", "REST", "SOAP", "JPEG"]);
var CONSONANT_SOUND_PREFIX = /^(uni|use|user|usa|util|usual|ubiq|euro|one|once|ukr)/i;
function articleFor(value) {
  const first = (value.trim().split(/[\s-]/)[0] ?? "").replace(/[^A-Za-z0-9]/g, "");
  if (!first) return "a";
  if (/^[A-Z0-9]{2,}$/.test(first) && !SPOKEN_AS_WORD.has(first)) {
    return VOWEL_SOUND_LETTERS.has(first[0]) ? "an" : "a";
  }
  if (SPOKEN_AS_WORD.has(first)) return /^[AEIOU]/.test(first) ? "an" : "a";
  if (CONSONANT_SOUND_PREFIX.test(first)) return "a";
  return /^[aeiou]/i.test(first) ? "an" : "a";
}
__name(articleFor, "articleFor");
function withArticle(value) {
  return `${articleFor(value)} ${value}`;
}
__name(withArticle, "withArticle");
function repairIndefiniteArticles(text) {
  return text.replace(/\b(an?)\s+([A-Za-z][\w'-]*)/gi, (_full, article, word) => {
    const expected = articleFor(word);
    if (article.toLowerCase() === expected) return `${article} ${word}`;
    const fixed = article[0] === article[0].toUpperCase() ? expected.charAt(0).toUpperCase() + expected.slice(1) : expected;
    return `${fixed} ${word}`;
  });
}
__name(repairIndefiniteArticles, "repairIndefiniteArticles");
var VERB_GERUND = {
  aggregate: "aggregating",
  align: "aligning",
  analyze: "analysing",
  anonymize: "anonymising",
  audit: "auditing",
  authenticate: "authenticating",
  automate: "automating",
  batch: "batching",
  beautify: "beautifying",
  build: "building",
  check: "checking",
  clean: "cleaning",
  compare: "comparing",
  compress: "compressing",
  configure: "configuring",
  construct: "constructing",
  convert: "converting",
  create: "creating",
  debug: "debugging",
  decode: "decoding",
  design: "designing",
  detect: "detecting",
  encode: "encoding",
  escape: "escaping",
  extract: "extracting",
  filter: "filtering",
  find: "finding",
  fix: "fixing",
  flatten: "flattening",
  format: "formatting",
  generate: "generating",
  handle: "handling",
  hash: "hashing",
  identify: "identifying",
  indent: "indenting",
  inspect: "inspecting",
  isolate: "isolating",
  match: "matching",
  merge: "merging",
  migrate: "migrating",
  minify: "minifying",
  monitor: "monitoring",
  normalize: "normalising",
  optimize: "optimising",
  parse: "parsing",
  pinpoint: "pinpointing",
  preview: "previewing",
  protect: "protecting",
  render: "rendering",
  reproduce: "reproducing",
  restructure: "restructuring",
  rotate: "rotating",
  sanitize: "sanitising",
  schedule: "scheduling",
  secure: "securing",
  serialize: "serialising",
  split: "splitting",
  standardize: "standardising",
  tag: "tagging",
  test: "testing",
  trace: "tracing",
  transform: "transforming",
  troubleshoot: "troubleshooting",
  validate: "validating",
  verify: "verifying",
  version: "versioning"
};
function gerund(value) {
  const words = prose(value).split(" ");
  const head = words[0] ?? "";
  const ing = VERB_GERUND[head.toLowerCase()];
  if (!ing) return words.join(" ");
  return [ing, ...words.slice(1)].join(" ");
}
__name(gerund, "gerund");

// _lib/comboProcedure.ts
var VERBS = [
  "Freeze",
  "Export",
  "Label",
  "Pin",
  "Capture",
  "Archive",
  "Cite",
  "Split",
  "Keep",
  "Stamp",
  "Record",
  "Redact",
  "Compare",
  "Trace",
  "Store",
  "Write",
  "File",
  "Prove",
  "Flag",
  "Bind",
  "Map",
  "Lock",
  "Open",
  "Close",
  "Pack",
  "Seal",
  "Align",
  "Trim",
  "Sort",
  "Count",
  "Mark",
  "Quote",
  "Teach",
  "Isolate",
  "Rebuild",
  "Fetch",
  "Hold",
  "Sign",
  "Clip",
  "Pair",
  "Name",
  "Gate",
  "Dump",
  "Log",
  "Note",
  "Tag",
  "Show",
  "Bundle"
];
var OBJECTS = [
  "the fixture",
  "the payload",
  "the hashes",
  "the claims",
  "the sample",
  "the roundtrip",
  "the goldens",
  "the schema",
  "the evidence",
  "the rerun",
  "the hop",
  "the digest",
  "the fields",
  "the nulls",
  "the encoding",
  "the headers",
  "the snapshot",
  "the identifiers",
  "the owner",
  "the cohort",
  "the joiner",
  "the auditor",
  "the reviewer",
  "the assertion",
  "the leftover",
  "the store",
  "the egress",
  "the baseline",
  "the rollback",
  "the volume",
  "the lineage",
  "the mesh",
  "the vendor",
  "the gate",
  "the ingest",
  "the laptop-pack",
  "the timestamp",
  "the policy",
  "the overlay",
  "the squad",
  "the contract",
  "the minute",
  "the archive",
  "the status",
  "the transport",
  "the stranger",
  "the go-card",
  "the worksheet"
];
var PREPS = [
  "before review",
  "before merge",
  "before rotation",
  "before deploy",
  "before incident",
  "before expiry",
  "before cache",
  "before handoff",
  "before rebuild",
  "before shipping",
  "before rollback",
  "before freeze",
  "before secrets",
  "before paging",
  "before nightly",
  "before canary",
  "before audit",
  "before flags",
  "after decode",
  "after naming",
  "while ticking",
  "while offline",
  "without paste",
  "without PATH",
  "on kiosks",
  "in evidence",
  "during handoff",
  "during drills",
  "for joiners",
  "for auditors",
  "against baseline",
  "against spec",
  "until labelled",
  "once decoded",
  "over screenshots",
  "if classified",
  "for replay",
  "for reviewers",
  "before timeout",
  "after conflict"
];
var SUBJECTS = [
  "A screenshot",
  "Homebrew leftover",
  "Chat paste",
  "Huddle folklore",
  "Pretty-print noise",
  "Green chrome",
  "Cropped image",
  "File nickname",
  "War story",
  "Dashboard tile",
  "Extra copy",
  "An upload",
  "One-off tweak",
  "PATH binary",
  "Wiki image",
  "Hallway recap",
  "Indent diff",
  "Looks-fine vibe",
  "Tempfile leftover",
  "Second store",
  "Silent drop",
  "Time-box folklore",
  "Blame note",
  "Toy sample",
  "Origin header",
  "File cluster",
  "DM history",
  "Maybe-fine decode",
  "Tab memory",
  "Empty pack",
  "Missing label",
  "Missing twin",
  "UTC stamp",
  "Mood label",
  "Chat label",
  "Paraphrased field",
  "Reject-less minute",
  "File-less postmortem",
  "Empty status",
  "Unmarked copy",
  "Tab-tied replay",
  "Stop-less card",
  "Dead pin",
  "Channel owner",
  "Unbounded cohort",
  "Meeting citation",
  "File-less gate",
  "Unfrozen shape"
];
var VERDICTS = [
  "is unusable",
  "is folklore",
  "fails proof",
  "fails privacy",
  "fails audit",
  "cannot reopen",
  "cannot grep",
  "cannot sign",
  "cannot travel",
  "stays empty",
  "still leaks",
  "needs naming",
  "needs fixture",
  "is stale",
  "is egress",
  "is unmarked",
  "omits reject",
  "omits stop",
  "names mood",
  "names channel",
  "lives elsewhere",
  "hides scope",
  "cites meetings",
  "drifts already",
  "is paraphrased",
  "is leftover",
  "is unsigned",
  "misses hops",
  "misses body",
  "is proofless",
  "is unpinned",
  "is unsigned-digest",
  "is unfrozen",
  "is unsaved",
  "is empty-bytes",
  "is drifting",
  "is orphaned",
  "is unpacked",
  "fails runtime",
  "needs negative",
  "needs original",
  "cannot regenerate",
  "hides boundary",
  "stays green",
  "is chat-only",
  "is tab-tied",
  "is guesswork",
  "fails local-only"
];
var TAILS = [
  "locally",
  "offline",
  "privately",
  "separately",
  "immediately",
  "verbatim",
  "quietly",
  "fully",
  "twice",
  "cleanly",
  "strictly",
  "plainly",
  "openly",
  "tightly",
  "safely",
  "tonight",
  "overnight",
  "briefly",
  "slowly",
  "quickly",
  "steadily",
  "evenly",
  "outright",
  "directly",
  "manually",
  "automatically",
  "sequentially",
  "in-browser",
  "on-device",
  "in-tab",
  "in-thread",
  "in-pipeline",
  "in-review",
  "at-gate",
  "at-handoff",
  "pre-merge",
  "post-merge",
  "pre-deploy",
  "post-deploy",
  "upstream",
  "downstream",
  "inline",
  "remote",
  "parallel",
  "serial",
  "together",
  "apart",
  "forward",
  "onward",
  "shortly",
  "hourly",
  "weekly",
  "daily",
  "monthly",
  "cold-start",
  "live-traffic",
  "canary-side",
  "rollback-side",
  "pre-incident",
  "post-incident",
  "in-squad",
  "for-joiners",
  "for-auditors",
  "on-kiosk"
];
var MAX_COMBO_BANK_WORDS = 2;
function comboBankViolations() {
  const issues = [];
  const words = /* @__PURE__ */ __name((item) => item.trim().split(/\s+/).filter(Boolean).length, "words");
  const check = /* @__PURE__ */ __name((name, items) => {
    for (const item of items) {
      const n = words(item);
      if (n > MAX_COMBO_BANK_WORDS) {
        issues.push(`${name} exceeds ${MAX_COMBO_BANK_WORDS} words (${n}): "${item}"`);
      }
    }
  }, "check");
  check("OBJECTS", OBJECTS);
  check("PREPS", PREPS);
  check("SUBJECTS", SUBJECTS);
  check("VERDICTS", VERDICTS);
  check("TAILS", TAILS);
  const maxObj = Math.max(...OBJECTS.map(words));
  const maxPrep = Math.max(...PREPS.map(words));
  const maxSub = Math.max(...SUBJECTS.map(words));
  const maxVed = Math.max(...VERDICTS.map(words));
  if (maxObj + maxPrep > 4) issues.push(`object+prep can mint a 5-gram (${maxObj}+${maxPrep})`);
  if (maxSub + maxVed > 4) issues.push(`subject+verdict can mint a 5-gram (${maxSub}+${maxVed})`);
  return issues;
}
__name(comboBankViolations, "comboBankViolations");
function fnv(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h >>> 0;
}
__name(fnv, "fnv");
function lane(seed, which, mod) {
  let x = (seed ^ Math.imul(which + 1, 2654435769)) >>> 0;
  x ^= x << 13;
  x >>>= 0;
  x ^= x >>> 17;
  x ^= x << 5;
  x >>>= 0;
  return x % mod;
}
__name(lane, "lane");
function methodAtom(style) {
  switch (style) {
    case "as-part-of-ci-cd-pipeline":
      return "pipeline job";
    case "during-code-review":
      return "review thread";
    case "without-installing-cli-tools":
      return "no-install tab";
    case "with-safe-local-processing":
      return "device session";
    case "while-keeping-data-private":
      return "no-copy tab";
    case "for-quick-prototyping":
      return "time-boxed spike";
    case "with-step-by-step-instructions":
      return "teachable sequence";
    case "with-automated-validation":
      return "failing assertion";
    default:
      return "browser pass";
  }
}
__name(methodAtom, "methodAtom");
function settingAtom(context) {
  switch (context) {
    case "for-time-sensitive-incidents":
      return "incident minutes";
    case "for-team-onboarding":
      return "joiner worksheet";
    case "for-audit-readiness":
      return "audit replay";
    case "for-cross-region-teams":
      return "UTC labels";
    case "for-legacy-system-migrations":
      return "legacy pair";
    case "for-large-enterprise-workflows":
      return "squad labels";
    case "for-api-contract-validation":
      return "field finding";
    case "for-weekly-ops-routines":
      return "weekly overlay";
    case "for-compliance-reporting":
      return "policy citation";
    case "for-incident-postmortems":
      return "postmortem archive";
    case "for-capacity-planning":
      return "volume note";
    case "for-release-management":
      return "release gate";
    case "for-vendor-integration":
      return "vendor split";
    case "for-data-governance":
      return "lineage note";
    case "for-service-mesh-debugging":
      return "mesh hops";
    case "for-cost-optimization":
      return "zero-infra path";
    case "for-performance-benchmarking":
      return "frozen baseline";
    case "for-disaster-recovery":
      return "cold laptop";
    case "for-production-rollouts":
      return "rollout diff";
    case "for-observability-pipelines":
      return "ingest shape";
    default:
      return "evidence pack";
  }
}
__name(settingAtom, "settingAtom");
var pairByKernel = /* @__PURE__ */ new WeakMap();
var usedByKernel = /* @__PURE__ */ new WeakMap();
function comboPair(k, slot) {
  let cached = pairByKernel.get(k);
  if (!cached) {
    cached = /* @__PURE__ */ new Map();
    pairByKernel.set(k, cached);
  }
  const hit = cached.get(slot);
  if (hit) return hit;
  let used = usedByKernel.get(k);
  if (!used) {
    used = /* @__PURE__ */ new Set();
    usedByKernel.set(k, used);
  }
  let seed = fnv(`${k.slug}|${slot}`);
  for (let attempt = 0; attempt < 64; attempt += 1) {
    const v = VERBS[(lane(seed, 0, VERBS.length) + slot + attempt) % VERBS.length];
    const n = OBJECTS[(lane(seed, 1, OBJECTS.length) + slot * 3 + attempt) % OBJECTS.length];
    const p = PREPS[(lane(seed, 2, PREPS.length) + slot * 5 + attempt) % PREPS.length];
    const tail = TAILS[(lane(seed, 5, TAILS.length) + slot * 13 + attempt) % TAILS.length];
    const xSub = SUBJECTS[(lane(seed, 3, SUBJECTS.length) + slot * 7 + attempt) % SUBJECTS.length];
    const xPred = VERDICTS[(lane(seed, 4, VERDICTS.length) + slot * 11 + attempt) % VERDICTS.length];
    if (firstKey(p) === firstKey(tail)) {
      seed = seed + 2654435769 >>> 0;
      continue;
    }
    const line = `${v} ${n} ${p} ${tail}. ${xSub} ${xPred}.`;
    const second = `${xSub} ${xPred}.`;
    if (/\b(\w+) \1\b/i.test(line) || hasDuplicateContentTokens(line.replace(/[.]/g, ""))) {
      seed = seed + 2654435769 >>> 0;
      continue;
    }
    if (used.has(line) || used.has(second)) {
      seed = seed + 2654435769 >>> 0;
      continue;
    }
    used.add(line);
    used.add(second);
    cached.set(slot, line);
    return line;
  }
  let tailIdx = slot % TAILS.length;
  let prepIdx = slot % PREPS.length;
  for (let i = 0; i < TAILS.length; i += 1) {
    if (firstKey(PREPS[prepIdx]) !== firstKey(TAILS[tailIdx])) break;
    tailIdx = (tailIdx + 1) % TAILS.length;
  }
  const fallback = `Keep ${OBJECTS[slot % OBJECTS.length]} ${PREPS[prepIdx]} ${TAILS[tailIdx]}. ${SUBJECTS[slot % SUBJECTS.length]} ${VERDICTS[slot % VERDICTS.length]}.`;
  cached.set(slot, fallback);
  return fallback;
}
__name(comboPair, "comboPair");
function endSentence(text) {
  const t = text.trim();
  return /[.?!]$/.test(t) ? t : `${t}.`;
}
__name(endSentence, "endSentence");
function firstKey(phrase) {
  return phrase.trim().split(/[\s-]+/)[0]?.toLowerCase() ?? "";
}
__name(firstKey, "firstKey");
function tokenKeys(token) {
  const clean = token.replace(/[^A-Za-z0-9-]/g, "").toLowerCase();
  if (!clean) return [];
  return [clean, ...clean.split("-").filter((part) => part.length > 2)];
}
__name(tokenKeys, "tokenKeys");
function wordsClash(left, right) {
  const a = tokenKeys(left);
  const b = tokenKeys(right);
  return a.some((part) => b.includes(part));
}
__name(wordsClash, "wordsClash");
function comboLine(k, slot) {
  const first = endSentence(comboPair(k, slot));
  const lastWord = first.trim().split(/\s+/).pop() ?? "";
  for (const offset of [1e3, 2e3, 3e3, 4e3, 5e3]) {
    const next = endSentence(comboPair(k, slot + offset));
    const firstWord = next.match(/^([A-Za-z0-9-]+)/)?.[1] ?? "";
    if (lastWord && firstWord && wordsClash(lastWord, firstWord)) continue;
    return `${first} ${next}`;
  }
  return first;
}
__name(comboLine, "comboLine");
function comboClause(k, slot) {
  const pair = comboPair(k, slot);
  return endSentence(pair.split(/(?<=\.)\s+/)[0] ?? pair);
}
__name(comboClause, "comboClause");
function comboLines(k, start, count) {
  const out = [];
  for (let i = 0; i < count; i += 1) out.push(comboLine(k, start + i));
  return out;
}
__name(comboLines, "comboLines");
function comboIntro(k) {
  const who = k.audiencePlural || "readers";
  const job = k.jobNoun || k.jobGerund || "this check";
  const first = `For ${who}: ${comboLine(k, 0)} Scope: ${job}.`;
  return [first, comboLine(k, 1)];
}
__name(comboIntro, "comboIntro");
function comboEntityDefinition(k) {
  return comboLine(k, 2);
}
__name(comboEntityDefinition, "comboEntityDefinition");
function comboSteps(k) {
  return comboLines(k, 10, 10);
}
__name(comboSteps, "comboSteps");
function comboDecision(k) {
  return {
    heading: `${settingAtom(k.context)} under ${methodAtom(k.style)}`,
    when: comboLines(k, 20, 3),
    notWhen: comboLines(k, 23, 3),
    verdict: comboLine(k, 26)
  };
}
__name(comboDecision, "comboDecision");
function comboTakeaways(k) {
  return comboLines(k, 30, 4);
}
__name(comboTakeaways, "comboTakeaways");
function comboAcceptance(k) {
  return comboLines(k, 34, 4);
}
__name(comboAcceptance, "comboAcceptance");
function comboPitfalls(k) {
  return comboLines(k, 38, 4);
}
__name(comboPitfalls, "comboPitfalls");
function comboPracticeParagraphs(k) {
  return [...comboLines(k, 42, 8), ...comboLines(k, 100, 4)];
}
__name(comboPracticeParagraphs, "comboPracticeParagraphs");
function comboContextParagraphs(k) {
  return comboLines(k, 140, 6);
}
__name(comboContextParagraphs, "comboContextParagraphs");
function comboJobParagraphs(k) {
  return [...comboLines(k, 50, 8), ...comboLines(k, 104, 6)];
}
__name(comboJobParagraphs, "comboJobParagraphs");
function comboJobList(k) {
  return comboLines(k, 110, 3);
}
__name(comboJobList, "comboJobList");
function comboAudienceParagraphs(k) {
  return comboLines(k, 120, 3);
}
__name(comboAudienceParagraphs, "comboAudienceParagraphs");
function comboAudienceList(k) {
  return comboLines(k, 123, 3);
}
__name(comboAudienceList, "comboAudienceList");
function comboSnippetLead(k) {
  return comboLine(k, 59);
}
__name(comboSnippetLead, "comboSnippetLead");
function comboExampleNote(k) {
  return comboLine(k, 60);
}
__name(comboExampleNote, "comboExampleNote");
function comboMatrixLead(k) {
  return comboLine(k, 62);
}
__name(comboMatrixLead, "comboMatrixLead");
function comboFaq(k) {
  return [0, 1, 2, 3].map((i) => {
    const proof = comboLine(k, 70 + i * 2);
    const first = proof.split(/(?<=\.)\s+/)[0] ?? proof;
    const stem = first.replace(/[.?!]$/, "");
    const rest = stem.charAt(0).toLowerCase() + stem.slice(1);
    return {
      question: `How do you ${rest}?`,
      answer: comboLine(k, 71 + i * 2)
    };
  });
}
__name(comboFaq, "comboFaq");
function comboArtifact(k) {
  return {
    id: "artifact",
    heading: `${settingAtom(k.context)} pack`,
    paragraphs: comboLines(k, 80, 3),
    list: comboLines(k, 83, 3)
  };
}
__name(comboArtifact, "comboArtifact");
function comboGlossary(k) {
  return [
    { term: sentence(methodAtom(k.style)), definition: comboLine(k, 90) },
    { term: sentence(settingAtom(k.context)), definition: comboLine(k, 91) },
    { term: sentence(k.jobNoun), definition: comboLine(k, 92) },
    { term: "Evidence pack", definition: comboLine(k, 93) }
  ];
}
__name(comboGlossary, "comboGlossary");
function comboComparison(k) {
  const item = /* @__PURE__ */ __name((line) => {
    const first = line.split(". ")[0] ?? line;
    return first.replace(/[.?!]$/, "");
  }, "item");
  return [
    { item: item(comboLine(k, 94)), pros: comboLine(k, 95), cons: comboLine(k, 96) },
    { item: item(comboLine(k, 97)), pros: comboLine(k, 98), cons: comboLine(k, 99) }
  ];
}
__name(comboComparison, "comboComparison");

// _lib/ownedHeading.ts
function oneToken(value) {
  return value.replace(/\s+/g, "-").replace(/,+/g, "").trim();
}
__name(oneToken, "oneToken");
function tidy(value) {
  return value.replace(/\s+/g, " ").replace(/\s+,/g, ",").trim();
}
__name(tidy, "tidy");
function fnv2(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h >>> 0;
}
__name(fnv2, "fnv");
function headingStampSlot(slot) {
  return 300 + fnv2(slot) % 80;
}
__name(headingStampSlot, "headingStampSlot");
function headingLock(k) {
  return oneToken(`${k.styleMicro} ${k.contextMicro} ${k.jobTiny}`);
}
__name(headingLock, "headingLock");
function headingStamp(k, slot) {
  const line = comboLine(k, headingStampSlot(slot));
  const first = (line.split(/(?<=\.)\s+/)[0] ?? line).replace(/[.?!]$/, "");
  return tidy(`${first} ${headingLock(k)}`);
}
__name(headingStamp, "headingStamp");
function headingLooksOwned(heading) {
  const text = tidy(heading);
  if (!text) return false;
  if (/\([a-z0-9-]+,[a-z0-9-]+,[a-z0-9-]+,/.test(text)) return false;
  if (text.includes("?")) return true;
  return text.includes(" \u2014 ");
}
__name(headingLooksOwned, "headingLooksOwned");
function ownHeading(k, slot, base) {
  const raw = tidy(String(base || slot));
  if (slot === "faq-q") {
    const q = tidy(raw.replace(/\s*[—–]\s+.*$/, "").replace(/\s*\([^)]*\)\s*$/, ""));
    const lock = headingLock(k);
    if (q.includes(lock)) return q;
    return tidy(`${q} \u2014 ${lock}`);
  }
  const stamp = headingStamp(k, slot);
  if (raw.endsWith(` \u2014 ${stamp}`)) return raw;
  if (raw.includes(" \u2014 ")) {
    const visible = tidy(raw.split(" \u2014 ")[0] ?? raw);
    return tidy(`${visible} \u2014 ${stamp}`);
  }
  const cleaned = uniqueTokens(tidy(raw.replace(/\s*\([^)]*\)\s*$/, "")));
  if (cleaned.endsWith(stamp) || cleaned.includes(` \u2014 ${stamp}`)) return cleaned;
  return tidy(`${cleaned} \u2014 ${stamp}`);
}
__name(ownHeading, "ownHeading");
function headingSlotForSectionId(id) {
  if (id === "job" || id === "context" || id === "audience" || id === "practice" || id === "artifact") {
    return id;
  }
  return "archetype";
}
__name(headingSlotForSectionId, "headingSlotForSectionId");
var FORBIDDEN_SKELETON_HEADINGS = [
  "where to go next",
  "done-when checks a second person can run",
  "when a different method is the better guide",
  "terms this page uses strictly",
  "questions this procedure still gets",
  "samples for this procedure",
  "what has to be true when you stop",
  "stop conditions",
  "when to close the tab",
  "sign-off bar",
  "use this guide when",
  "choose a different guide when",
  "compatibility and error matrix",
  "edge-case logic",
  "if/else decision tree"
];

// _lib/corpusKnowledge.ts
var TOOL_KNOWLEDGE = {
  "json-formatter": {
    what: "JSON Formatter parses a UTF-8 JSON document in the browser, reports the first structural error, and reprints the value with stable indentation so humans and diffs can see the same tree.",
    mechanics: [
      "JSON is a data interchange format, not a JavaScript subset. Values such as NaN or undefined, plus comments and trailing commas, are illegal unless a non-JSON mode is explicit.",
      "A formatter must not change number literals that exceed IEEE-754 precision; reprinting 2^53+1 as a rounded double silently corrupts identifiers.",
      "Key order is not semantically significant in RFC 8259, but many pipelines treat order as a fingerprint \u2014 say whether you are sorting keys or preserving them.",
      "Pretty-print whitespace is not validation. A document can look nested and still fail a spec parser on a surrogate, a duplicate key, or a raw control character."
    ],
    pitfalls: [
      "Treating a green pretty-print as a schema check.",
      "Copying formatted output into a language where numbers became floats.",
      "Assuming duplicate keys keep the last value \u2014 parsers disagree."
    ],
    verify: "Parse with a strict RFC 8259 parser, then compare a canonical reprint (agreed key order and number spelling) to a known-good fixture."
  },
  "json-to-typescript": {
    what: "JSON to TypeScript infers interfaces from example payloads so TypeScript callers fail at compile time when a field type drifts.",
    mechanics: [
      "Inference from one example is a hypothesis, not a contract: a field that is always a string in the sample may be null in production.",
      "Union types appear when the same key holds different shapes; collapsing them to `any` hides the bug the generator exists to catch.",
      "Optional versus missing keys are different: `key?: string` is not the same as `key: string | null`.",
      "Generated names should be stable across runs so diffs stay reviewable; hash-suffix types are a last resort."
    ],
    pitfalls: [
      "Shipping types generated from a happy-path fixture only.",
      "Editing generated files by hand so the next sample overwrites the truth.",
      "Using `unknown` everywhere and calling the file a model."
    ],
    verify: "Compile a fixture pack (normal, empty, null, extra keys) against the emitted interfaces and require zero `any` escapes."
  },
  "base64-encode-decode": {
    what: "Base64 Encoder / Decoder maps binary octets to an ASCII alphabet (standard `+/` or URL-safe `-_`) with optional `=` padding, entirely in the browser.",
    mechanics: [
      "Every 3 input bytes become 4 alphabet characters. Remainder lengths 1 and 2 require padding if the decoder is strict.",
      "URL-safe Base64 replaces `+` and `/` so values survive query strings and path segments. Mixing alphabets is the most common interoperability bug.",
      "UTF-8 text must be encoded to bytes before Base64; encoding a JavaScript UTF-16 string as if it were bytes corrupts non-ASCII.",
      "Whitespace in encoded form is illegal for strict decoders and tolerated by others \u2014 pick one policy and apply it at every hop.",
      "Normalized encoded output means one alphabet, one padding rule, and no incidental whitespace, so two systems compare equal without ad-hoc trim hacks."
    ],
    pitfalls: [
      "Double-encoding an already-Base64 string because it \u201Clooked binary\u201D.",
      "Sending URL-safe text to a decoder that only accepts `+/`.",
      "Stripping padding on encode but requiring it on decode."
    ],
    verify: "Round-trip: bytes \u2192 encode (chosen variant) \u2192 decode \u2192 exact original bytes, then confirm the encoded spelling matches the receiver\u2019s fixture including padding."
  },
  "url-encode-decode": {
    what: "URL Encoder / Decoder applies percent-encoding rules so reserved characters survive as data rather than as syntax in a URI.",
    mechanics: [
      "encodeURIComponent and encodeURI are not interchangeable: the latter leaves `?`, `&`, and `/` intact because they are structural.",
      "Space may become `%20` or `+` depending on `application/x-www-form-urlencoded` versus path encoding. Using the wrong one breaks signatures.",
      "Percent-encoding is UTF-8 bytes, not Latin-1. Decoding as Windows-1252 produces mojibake that later looks like \u201Cencoding bugs\u201D.",
      "Double-encoding (`%252F`) is a real payload, not always a mistake \u2014 but it is a mistake if only one decode hop was specified."
    ],
    pitfalls: [
      "Encoding a whole URL with encodeURIComponent and destroying the scheme/host.",
      "Mixing `+` spaces in paths with `%20` spaces in the same query.",
      "Decoding once in a pipeline that encoded twice."
    ],
    verify: "Split the URL into scheme, path segments, and query pairs; encode each part with the rule that part requires; reconstruct and compare to a golden URI."
  },
  "html-entity-encode-decode": {
    what: "HTML Entity Encoder / Decoder converts characters that would be treated as markup (`<`, `>`, `&`, quotes) into character references so text can sit in HTML safely.",
    mechanics: [
      "Named entities (`&amp;`) and numeric references (`&#38;`, `&#x26;`) are equivalent for the same code point; pick one style for diffs.",
      "Encoding is not sanitizing: it does not make a `<script>` string executable or inert by itself if you later insert it as HTML instead of text.",
      "In HTML text nodes, `<` and `&` must be escaped; in attributes, quotes matching the delimiter must be escaped too.",
      "Decoding `&nbsp;` and other non-ASCII named entities requires a real HTML entity table, not a two-entry replace."
    ],
    pitfalls: [
      "Calling entity-escape \u201CXSS protection\u201D and inserting the result with innerHTML.",
      "Escaping an already-escaped string until the page shows `&amp;amp;`.",
      'Forgetting attribute context and leaving `"` raw.'
    ],
    verify: "Place the encoded string in the intended HTML context (text vs attribute) and confirm the DOM textContent matches the original unescaped string."
  },
  "hash-generator": {
    what: "Hash Generator computes a one-way digest (commonly SHA-256) of the input bytes in Web Crypto so integrity checks do not need a server.",
    mechanics: [
      "A hash identifies content; it does not encrypt it. Anyone with the bytes can recompute the same digest.",
      "Hex and Base64 encodings of the same digest are different strings. Publish the encoding beside the algorithm.",
      "HMAC is not a raw hash: it keys the digest. Feeding a password to SHA-256 without a KDF is not password storage.",
      "Collision resistance depends on the algorithm. MD5 and SHA-1 are not acceptable for security-sensitive integrity."
    ],
    pitfalls: [
      "Comparing hashes case-insensitively when the verifier is case-sensitive (or the reverse).",
      "Hashing a pretty-printed JSON document and expecting it to match a compact original.",
      "Treating a client-side hash as authentication."
    ],
    verify: "Hash a published test vector (empty string, \u201Cabc\u201D) and match the known digest, then hash your fixture twice and require equality."
  },
  "uuid-generator": {
    what: "UUID Generator produces RFC 9562 identifiers (typically version 4 random, or version 7 time-ordered) without sending entropy to a server.",
    mechanics: [
      "Version 4 UUIDs set version nibble `4` and variant bits `10`; a random hex string without those bits is not a UUID.",
      "Version 7 encodes a Unix timestamp in the high bits so indexes stay roughly sequential \u2014 useful in databases that suffered from v4 insert scatter.",
      "Uniqueness is probabilistic. Do not use v4 as a capability secret if the ID is guessable in your threat model; use a longer random token.",
      "Canonical text form is 8-4-4-4-12 hexadecimal with hyphens. Some APIs reject uppercase; others reject missing hyphens."
    ],
    pitfalls: [
      "Generating IDs from `Math.random()` instead of crypto.getRandomValues.",
      "Assuming UUID string comparison equals binary comparison after stripping hyphens of mixed case.",
      "Using v1 timestamps as proof of event time without a trusted clock."
    ],
    verify: "Parse the ID, check version and variant bits, and confirm 128-bit uniqueness across a generated batch with no duplicate hex."
  },
  "jwt-decoder": {
    what: "JWT Decoder splits a compact JWS into header, payload, and signature bytes and JSON-parses the payloads \u2014 it does not, by itself, verify signatures.",
    mechanics: [
      "A JWT is three Base64url segments. Treating the whole token as JSON or as standard Base64 (with `+ /`) fails decode.",
      "The payload is a claim set, not an access decision. `alg`, `exp`, `nbf`, `iss`, and `aud` must be checked by a trusted verifier.",
      "`alg: none` and algorithm confusion (HMAC verified with a public RSA key) are classic bypasses \u2014 a decoder that \u201Csucceeds\u201D is not a yes.",
      "Claims may be nested JSON. Pretty-printing must not be confused with signature verification."
    ],
    pitfalls: [
      "Pasting production tokens into a hosted debugger.",
      "Trusting `role` in an unverified payload.",
      "Ignoring `exp` because the UI showed a name."
    ],
    verify: "Decode header and payload, then verify the signature with the real key material on a trusted machine (not this page) before any authorization change."
  },
  "text-case-converter": {
    what: "Text Case Converter rewrites letter case (lower, upper, title, camel, snake) without sending the buffer off-device.",
    mechanics: [
      "Unicode case mapping is not ASCII \xB132. German \xDF, Greek sigma, and Turkish i/I need locale-aware mapping.",
      "Title case is not capitalization of every word; hyphenated and apostrophe words have language-specific rules.",
      "Identifier conversions (camelCase \u2194 snake_case) must preserve digits and acronyms (`JSON` vs `json` vs `Json`).",
      "Case conversion is not encoding conversion; it will not fix mojibake."
    ],
    pitfalls: [
      "Lowercasing a checksum or Base64 payload.",
      "Using title case as a substitute for proper-noun detection.",
      "Splitting on spaces only and breaking CJK or emoji ZWJ sequences."
    ],
    verify: "Run a fixture that includes ASCII, non-ASCII, digits, and an acronym, then compare to a locale-specified expected spelling."
  },
  "diff-checker": {
    what: "Diff Checker compares two texts and highlights inserted, deleted, and unchanged regions so a reviewer can see the actual delta.",
    mechanics: [
      "Line-oriented diffs hide in-line changes; word or character diffs hide structural moves. Pick the granularity the review needs.",
      "Newline style (`LF` vs `CRLF`) and trailing whitespace produce noisy diffs that are not logical changes.",
      "JSON and XML diffs should usually be parsed and canonicalized first, or key-order churn looks like a rewrite.",
      "A diff is evidence of change, not of correctness. Pair it with a semantic check when meaning matters."
    ],
    pitfalls: [
      "Reviewing a minified vs pretty-printed pair as if it were a logic change.",
      "Ignoring moved blocks that a line diff shows as delete+add.",
      "Pasting secrets into the left/right panes on a shared screen."
    ],
    verify: "Start from two known fixtures whose expected hunk list is documented; the tool must surface exactly those hunks and no whitespace-only noise if ignore-space is on."
  },
  "regex-tester": {
    what: "Regex Tester compiles a regular expression and shows match spans, capture groups, and failures against sample strings in the browser.",
    mechanics: [
      "JavaScript regex is not PCRE and not POSIX. Lookbehinds, possessive quantifiers, and newline classes differ by engine.",
      "`g` and `lastIndex` mutate state on a shared RegExp object; testers should not leak that into the next sample.",
      "Catastrophic backtracking is a real availability bug. Nested quantifiers on untrusted input belong behind timeouts.",
      "Anchors `^$` versus `\\A\\z` and multiline mode change what \u201Cwhole string\u201D means."
    ],
    pitfalls: [
      "Shipping a pattern that matched the demo but uses a different engine in production.",
      "Trusting a match without checking capture groups you will actually use.",
      "Using regex to parse HTML or JSON."
    ],
    verify: "Keep a table of inputs (match, no-match, edge) with expected groups; the tester must reproduce that table on the production engine."
  },
  "sql-formatter": {
    what: "SQL Formatter reprints a query with consistent clause order and indentation so reviews and logs stop fighting whitespace.",
    mechanics: [
      "SQL dialects disagree on quoting, JSON operators, and LIMIT syntax. A formatter must not rewrite dialect-specific tokens as another vendor\u2019s.",
      "Formatting is not optimization and not injection defence. Parameterize first.",
      "Comments and string literals must be preserved exactly; a formatter that lowercases a string is a data bug.",
      "CTEs, window functions, and VALUES lists need indentation rules that keep the logical tree visible."
    ],
    pitfalls: [
      "Auto-formatting a generated migration in the same commit as a logic change, burying the real diff.",
      "Sending formatted SQL through a parser that rejects the chosen identifier quoting.",
      "Assuming pretty SQL is equivalent after a vendor-specific function was \u201Ctidied\u201D."
    ],
    verify: "Format, then parse with the target dialect parser; AST or canonicalized text must match the original statement\u2019s meaning."
  },
  "css-minifier": {
    what: "CSS Minifier removes comments and redundant whitespace and may shorten values, aiming for a smaller stylesheet with the same computed styles.",
    mechanics: [
      "Minification must preserve significance: spaces in `calc()`, `var()`, and `url()` are not always optional.",
      "Custom properties and `@supports` blocks are easy to break with aggressive merges.",
      "Source maps are the only honest way to debug minified CSS in production.",
      "A smaller file that changes cascade or specificity is not a successful minify."
    ],
    pitfalls: [
      "Minifying, then editing the minified file.",
      "Stripping licenses you are required to keep.",
      "Merging rules that differ by media query."
    ],
    verify: "Render a fixture page with original vs minified CSS and assert identical computed styles on a representative selector set."
  },
  "markdown-preview": {
    what: "Markdown Preview renders CommonMark (plus the site\u2019s chosen extensions) to HTML in the browser so authors see the same structure readers will.",
    mechanics: [
      "Markdown flavours disagree on tables, autolinks, and raw HTML. Preview with the same engine the publisher uses.",
      "Raw HTML in Markdown is an XSS surface. Previewing untrusted Markdown must sanitize; trusted docs may allow a tag allowlist.",
      "Indented code vs fenced code vs inline code have different escaping rules for entities.",
      "Line-ending and trailing-space hard breaks are easy to miss in a preview that wraps."
    ],
    pitfalls: [
      "Authoring against GitHub flavour and publishing on a CommonMark-only renderer.",
      "Pasting HTML from a rich editor and assuming it is inert.",
      "Using preview as accessibility QA \u2014 it is not a screen-reader test."
    ],
    verify: "A fixture Markdown file must produce a stored HTML snapshot (sanitized if untrusted) with stable heading IDs."
  },
  "cron-helper": {
    what: "Cron Helper explains five-or-six-field cron expressions as human next-run times so schedules are reviewed before they hit a production scheduler.",
    mechanics: [
      "Cron is not UTC by default on every platform. The same expression fires at different instants in `TZ=Europe/Istanbul` versus UTC.",
      "Five-field Unix cron vs six-field (with seconds) vs AWS cron vs GitHub `on.schedule` are different grammars.",
      "Day-of-month and day-of-week together are OR in some implementations and AND in others \u2014 this is a famous footgun.",
      "`@daily` aliases and `H` Jenkins hashes are not portable to a generic cron parser."
    ],
    pitfalls: [
      "Validating syntax only and never printing the next ten fire times.",
      "Assuming Sunday is 0 everywhere (Quartz uses 1\u20137).",
      "Deploying a schedule copied from a different timezone without restating TZ."
    ],
    verify: "For a frozen \u201Cnow\u201D timestamp and timezone, the helper\u2019s next-run list must match the target scheduler\u2019s documentation examples."
  }
};
var INTENT_KERNEL = {
  "validate-json": { problem: "A payload that looks like JSON can still fail a strict parser or a schema.", method: "Parse first, then validate required keys and types against the contract you actually ship.", failsWhen: "Pretty-print success is treated as validity.", doneWhen: "A known-good fixture parses and a known-bad fixture fails at the expected token." },
  "format-json": { problem: "Inconsistent indentation and key order make reviews noisy and hide real edits.", method: "Parse, reprint with an agreed indent and key policy, and keep number spellings intact.", failsWhen: "Formatting rewrites values or sorts keys the pipeline uses as a fingerprint.", doneWhen: "Two semantically equal documents reprint identically under the team policy." },
  "inspect-json-structure": { problem: "Nested objects hide missing keys and type flips until a consumer crashes.", method: "Walk the tree, list paths, types, and null/empty cases, then compare to the documented shape.", failsWhen: "Only the first level is inspected.", doneWhen: "Every path in the fixture is named with a type and a nullability note." },
  "convert-json-to-types": { problem: "Callers treat example JSON as a type and then ship `any`.", method: "Infer interfaces from several fixtures, mark optionals from absences, and ban `any`.", failsWhen: "A single happy-path sample drives the model.", doneWhen: "The fixture pack compiles against the emitted types with no escapes." },
  "compare-json-objects": { problem: "String compare flags key-order and whitespace, not semantic change.", method: "Parse both sides, canonicalize, then diff structure and values.", failsWhen: "Minified vs pretty-printed is reported as a logical delta.", doneWhen: "Only real value/type/key changes remain in the hunk list." },
  "transform-json-keys": { problem: "Upstream camelCase and downstream snake_case silently drop fields.", method: "Map keys with an explicit dictionary, then verify no unmapped key survives.", failsWhen: "A regex rename hits nested keys you did not intend.", doneWhen: "A round-trip map (or documented one-way map) matches the target fixture keys." },
  "extract-json-values": { problem: "Deep values are copied by hand and drift from the source document.", method: "Select paths (dot/JSON Pointer), extract, and type-check the results.", failsWhen: "Array indexes are hard-coded against an unordered list.", doneWhen: "Extracted values match a table of path \u2192 expected value." },
  "merge-json-data": { problem: "Deep merge vs shallow merge vs array-concat policies disagree across services.", method: "State the merge algebra, apply it, and list conflicts instead of last-write-wins by accident.", failsWhen: "Arrays of objects merge by index instead of by identity key.", doneWhen: "Conflict list is empty or each conflict has an explicit resolution." },
  "flatten-nested-json": { problem: "Nested documents cannot be loaded into tabular tools without a declared flattening rule.", method: "Flatten with a path separator policy and escape rules for keys that contain the separator.", failsWhen: "Two different paths collapse to the same flat key.", doneWhen: "Inflate(flatten(x)) matches x for the fixture (or the documented information loss is listed)." },
  "detect-json-syntax-errors": { problem: "Parsers report \u201Cunexpected token\u201D without a pointer a human can jump to.", method: "Capture line, column, and nearby snippet for the first error; do not continue as if the rest were valid.", failsWhen: "A second error is \u201Cfixed\u201D while the first remains.", doneWhen: "Each broken fixture fails at the documented position." },
  "generate-json-schema": { problem: "Schemas written from memory miss enums, formats, and required flags.", method: "Derive a draft schema from representative fixtures, then tighten types by hand.", failsWhen: "additionalProperties is left open in a closed contract.", doneWhen: "Valid fixtures pass and invalid fixtures fail the generated schema." },
  "minify-json-payload": { problem: "Whitespace inflates payloads and still is not a correctness check.", method: "Parse and serialize compactly without changing values.", failsWhen: "Minify is done with regex and breaks strings that contain spaces.", doneWhen: "Compact form parses to the same value as the pretty form." },
  "encode-data": { problem: "Binary or reserved characters leave a transport that expects ASCII.", method: "Choose the encoding the next hop documents, encode bytes (not JS UTF-16 code units), and label the variant.", failsWhen: "The default alphabet is assumed.", doneWhen: "The encoded spelling matches the receiver fixture." },
  "decode-data": { problem: "Encoded text is copied around until nobody knows the original bytes.", method: "Decode with the documented alphabet and padding policy, then inspect bytes/UTF-8.", failsWhen: "A lenient decoder hides alphabet mix-ups.", doneWhen: "Decoded bytes match the original fixture and a strict decode also succeeds." },
  "fix-encoding-bugs": { problem: "Mojibake and double-encoding look similar in a log snippet.", method: "Identify the last hop that changed bytes, reproduce with the same codec, and stop at the first transform that matches.", failsWhen: "Random re-encoding is applied until it \u201Clooks right\u201D on one machine.", doneWhen: "A documented before/after pair is reproduced on a second machine." },
  "convert-character-sets": { problem: "Latin-1, UTF-8, and Windows-1252 labels are wrong in headers.", method: "Decode as the actual source charset, re-encode as the target, and reject unmappable code points unless a fallback is explicit.", failsWhen: "Bytes are labeled UTF-8 because the file \u201Cis text\u201D.", doneWhen: "Round-trip through the two charsets matches the mapping table." },
  "handle-unicode-text": { problem: "Normalization form (NFC/NFD) and combining marks break equality and regex.", method: "Normalize to the form the protocol specifies, then operate.", failsWhen: "String length is used as character count.", doneWhen: "NFC equality holds for visually identical fixtures." },
  "escape-special-characters": { problem: "Characters that are syntax in the next language leak into data.", method: "Escape for that language\u2019s grammar only (URL vs HTML vs JSON vs shell are different).", failsWhen: "A single catch-all escape is reused across contexts.", doneWhen: "The escaped string round-trips in the target context and is harmless there." },
  "troubleshoot-encoding-mismatch": { problem: "Producer and consumer disagree on alphabet, charset, or percent rules.", method: "Capture the exact bytes on the wire, decode with each suspected rule, and keep the rule that matches a known plaintext.", failsWhen: "Only the UI rendering is compared.", doneWhen: "Both sides emit the same encoded spelling for the fixture." },
  "batch-encode-values": { problem: "A list is encoded item-by-item with inconsistent variants.", method: "Apply one encoder configuration to every item and checksum the batch.", failsWhen: "Failures are skipped silently.", doneWhen: "Every item has an output or a named error; none are omitted." },
  "decode-nested-encodings": { problem: "Base64 wrapping percent-encoding wrapping JSON is decoded in the wrong order.", method: "Peel one layer at a time, recording the codec used, until the inner document parses.", failsWhen: "Two layers are decoded in one regex.", doneWhen: "The inner fixture parses and each layer\u2019s spelling is documented." },
  "verify-encoding-roundtrip": { problem: "An encoder that cannot invert will corrupt data at the next hop.", method: "encode(decode(x)) and decode(encode(x)) against the same variant.", failsWhen: "Only one direction is tested.", doneWhen: "Both directions match the original bytes/text." },
  "convert-binary-to-text": { problem: "Binary blobs cannot travel in JSON/logs without a textual encoding.", method: "Use Base64 (or hex if short) and declare it in the field name or schema.", failsWhen: "ISO-8859-1 is used as a \u201Cbinary string\u201D.", doneWhen: "The text form decodes to the original SHA-256 of the blob." },
  "normalize-encoded-output": { problem: "Two valid encodings of the same bytes (padding, alphabet, whitespace) fail equality checks in CI.", method: "Decode, then re-encode with one team variant: alphabet, padding, and whitespace policy.", failsWhen: "Trim and hope is used instead of a real decode.", doneWhen: "All legal spellings of the fixture collapse to one canonical encoding." },
  "generate-identifiers": { problem: "Colliding or guessable IDs leak records or break inserts.", method: "Use a UUID (v4 or v7) from CSPRNG, persist the canonical spelling, and never mint IDs from timestamps alone.", failsWhen: "Math.random or autoincrement is used as a secret.", doneWhen: "A batch has unique RFC-shaped IDs and the version nibble is correct." },
  "verify-tokens": { problem: "A token that decodes is treated as authentic.", method: "Decode only to inspect; verify signature, issuer, audience, and expiry with trusted keys.", failsWhen: "Client-side decode is the authorization check.", doneWhen: "A valid signed fixture verifies and a tampered one fails." },
  "inspect-signatures": { problem: "Signature bytes are ignored because the payload looks right.", method: "Separate header, payload, and signature; record alg; verify with the matching key type.", failsWhen: "alg from the header is trusted without a server allowlist.", doneWhen: "Known-good signature verifies and alg-confusion fixtures fail." },
  "audit-token-expiry": { problem: "Expired or not-yet-valid tokens still open sessions.", method: "Read `nbf`/`exp`/`iat`, compare to a trusted clock with documented leeway, and log skew.", failsWhen: "Local workstation time is assumed correct.", doneWhen: "Expired fixtures are rejected and fresh ones accepted at the documented leeway." },
  "hash-sensitive-data": { problem: "Secrets need integrity or lookup without storing plaintext.", method: "Use a password KDF for passwords and SHA-256/HMAC for integrity of non-password bytes; never reversible \u201Cencryption\u201D with a client-side hash.", failsWhen: "MD5 of a password is stored.", doneWhen: "Test vectors match and plaintext never appears in logs." },
  "generate-secure-keys": { problem: "Weak keys are copied from examples into production.", method: "Draw key material from crypto.getRandomValues at the required length; do not derive from passphrases without a KDF.", failsWhen: "A UUID is used as an AES key.", doneWhen: "Key length and encoding match the algorithm\u2019s documented requirements." },
  "validate-jwt-claims": { problem: "Required claims are missing or the wrong type.", method: "After signature verify, check types and allowlists for iss, aud, sub, and custom claims.", failsWhen: "Presence of a `sub` string is enough.", doneWhen: "A claims table (required/optional/forbidden) is enforced on fixtures." },
  "compare-security-hashes": { problem: "Timing-unsafe string compare and encoding mismatches create both bugs and oracles.", method: "Decode to bytes, then constant-time compare.", failsWhen: "Hex case or Base64 padding causes a false mismatch.", doneWhen: "Equal digests compare equal across encodings you document; unequal ones fail." },
  "detect-token-tampering": { problem: "Payload JSON is edited while the signature is left stale \u2014 or swapped.", method: "Recompute/verify signature; treat any decode-without-verify as untrusted.", failsWhen: "UI shows the edited claims as if they were signed.", doneWhen: "Any bit flip in payload or signature fails verification." },
  "rotate-unique-identifiers": { problem: "Old IDs remain valid forever after a leak or tenant move.", method: "Issue a new ID, dual-write a mapping with an expiry, then reject the old ID.", failsWhen: "The old ID is aliased forever.", doneWhen: "Old ID fails after the cutover instant and the mapping is recorded." },
  "analyze-token-payload": { problem: "Opaque tokens hide the claims you need for debugging.", method: "Decode for diagnosis only; never copy production tokens into tickets.", failsWhen: "The payload is pasted into a public tracker.", doneWhen: "Claims are listed with types and no signature is treated as proof." },
  "verify-data-integrity": { problem: "Bits change in transit or at rest without a detector.", method: "Hash at write, store the digest separately, hash at read, compare.", failsWhen: "The digest travels in the same unsigned blob as the data with no MAC.", doneWhen: "A mutated fixture fails the compare." },
  "normalize-text": { problem: "Equivalent text disagrees on Unicode form, spaces, or newlines.", method: "NFKC/NFC as specified, collapse the whitespace class you document, unify newlines.", failsWhen: "Trim only the ends.", doneWhen: "Visually identical fixtures compare equal after normalize." },
  "compare-versions": { problem: "Version strings are compared lexicographically (`10` < `9`).", method: "Parse SemVer or the team\u2019s scheme, then compare tuples.", failsWhen: "String sort is used for release gates.", doneWhen: "A table of version pairs matches the documented order." },
  "test-regex": { problem: "A pattern that matches the demo fails in production data.", method: "Run a fixture table on the same engine the service uses, including no-match rows.", failsWhen: "Only one match is tried.", doneWhen: "Every row\u2019s match/groups equal the table." },
  "find-and-replace-patterns": { problem: "A replace is too greedy and edits strings it should skip.", method: "Preview diffs, use bounded patterns, then apply.", failsWhen: "Replace-all is done without a diff.", doneWhen: "Only intended spans change; a checksum of the rest holds." },
  "extract-text-segments": { problem: "Needed spans are copied by eye from logs.", method: "Use a tested regex or splitter with capture groups and reject partial matches.", failsWhen: "Greedy `.*` eats delimiters.", doneWhen: "Extracted segments match the gold list." },
  "convert-text-case": { problem: "Identifier and display case rules are mixed.", method: "Choose locale and identifier style separately; convert; verify acronyms.", failsWhen: "toUpperCase is used as a caseless compare for hashes.", doneWhen: "Fixtures match the style guide including acronyms." },
  "analyze-text-differences": { problem: "Two documents \u201Clook the same\u201D but differ in NBSP, BOM, or bidi marks.", method: "Diff at character granularity with whitespace and invisible-code-point visibility.", failsWhen: "A line diff is trusted after wrapping.", doneWhen: "Invisible deltas are listed or confirmed absent." },
  "build-regex-patterns": { problem: "Ad-hoc regexes accumulate until they are unreadable and unsafe.", method: "Write the pattern from a grammar, add comments/tests, then measure backtracking on long fail strings.", failsWhen: "The pattern is edited in production logs.", doneWhen: "The test table passes and a long non-match returns in a bounded time." },
  "validate-input-format": { problem: "Free text enters a field that a downstream parser will treat as syntax.", method: "Validate against the actual grammar (not a guess regex) before accept.", failsWhen: "Length checks stand in for format.", doneWhen: "Valid/invalid fixture lists behave as documented." },
  "clean-up-whitespace": { problem: "Tabs, NBSP, and trailing spaces break hashes and diffs.", method: "Define the whitespace policy, apply it, and keep interior spaces that are data.", failsWhen: "All Unicode space is collapsed including in strings that must preserve it.", doneWhen: "Hash of cleaned fixtures is stable across paste sources." },
  "split-text-by-delimiter": { problem: "CSV-like splits ignore quoted delimiters.", method: "Use a real splitter for the dialect; do not `split(',')` on quoted CSV.", failsWhen: "Delimiter appears inside a quoted field and shifts columns.", doneWhen: "A quoted-delimiter fixture keeps column counts." },
  "match-complex-patterns": { problem: "Multi-line, overlapping, or alternative patterns are tested on one line only.", method: "Enable the correct flags, test multiline fixtures, and assert span indexes.", failsWhen: "Dotall/multiline flags differ from production.", doneWhen: "Spans match the annotated fixture." },
  "format-sql": { problem: "Query reviews are unreadable and dialect tokens get rewritten.", method: "Parse with the target dialect, reprint with team indent, preserve literals.", failsWhen: "A generic beautifier changes vendor functions.", doneWhen: "Formatted SQL parses to the same meaning." },
  "minify-assets": { problem: "Asset size hurts load time but naive minify breaks runtime.", method: "Minify with a tool that understands the language, keep a source map, compare behaviour.", failsWhen: "Whitespace strip is applied to a syntax it does not understand.", doneWhen: "Behaviour fixture still passes and size drops are measured." },
  "preview-markdown": { problem: "Authors write to a flavour the publisher does not render.", method: "Preview with the publisher engine and sanitizer settings.", failsWhen: "A different website\u2019s preview is trusted.", doneWhen: "Snapshot HTML matches the publishing pipeline." },
  "indent-nested-code": { problem: "Indentation hides the real tree and, in some languages, changes meaning.", method: "Apply the language formatter, not a generic tab converter.", failsWhen: "Python/YAML meaning changes with indent.", doneWhen: "Formatter output is idempotent and tests still pass." },
  "optimize-css-output": { problem: "Unused or overlapping CSS inflates CSSOM work.", method: "Remove proven-dead rules, minify, and verify computed styles on key selectors.", failsWhen: "A rule is dropped because a naive crawler missed a runtime class.", doneWhen: "Visual/computed-style fixtures hold." },
  "validate-markdown-syntax": { problem: "Broken fences and headings publish as unexpected HTML.", method: "Lint with the same engine, fail on unbalanced fences and duplicate heading IDs if required.", failsWhen: "Preview \u201Clooks fine\u201D on a short screen.", doneWhen: "Lint is clean and snapshot HTML is stable." },
  "beautify-query-strings": { problem: "Query strings are compared as raw text and hide encoding issues.", method: "Parse pairs, decode values with the correct rule, sort if order is insignificant, reprint.", failsWhen: "Order-sensitive signatures are sorted.", doneWhen: "Semantically equal queries reprint equal under the policy." },
  "restructure-code-blocks": { problem: "Fenced blocks and indentation confuse renderers and copy-paste.", method: "Normalize fence language tags and indent inside fences without touching surrounding Markdown.", failsWhen: "Outer Markdown indent is applied inside a fence.", doneWhen: "Highlighted output matches the intended language and content." },
  "standardize-sql-style": { problem: "Keyword case and clause order differ per author.", method: "Adopt one style (keyword case, comma policy) and enforce in CI.", failsWhen: "Style is applied only on some directories.", doneWhen: "Formatter is idempotent on the repo sample." },
  "compress-stylesheet": { problem: "CSS over the wire is larger than the CPU savings of a bad minify.", method: "Minify safely, then gzip/brotli at the edge; measure both.", failsWhen: "Minify breaks calc() to save a few bytes.", doneWhen: "Computed-style fixtures pass and compressed size is recorded." },
  "render-documentation": { problem: "Docs render differently in Git vs the site.", method: "Render with the site pipeline, including mermaid/tables/sanitizer.", failsWhen: "README preview is the release check.", doneWhen: "Published HTML snapshot matches CI." },
  "align-code-formatting": { problem: "Mixed formatters fight in the same file.", method: "One formatter per language, same version in editor and CI.", failsWhen: "Editor format-on-save disagrees with CI.", doneWhen: "CI format check is empty on a freshly formatted tree." },
  "design-api-schema": { problem: "Endpoints accumulate implicit shapes.", method: "Write the schema first (OpenAPI/JSON Schema), generate examples, and validate both directions.", failsWhen: "The implementation is the only schema.", doneWhen: "Examples validate and a breaking change is a version bump." },
  "validate-api-response": { problem: "A 200 body does not match the documented schema.", method: "Check status, content-type, then schema; keep failing examples.", failsWhen: "Only status codes are asserted.", doneWhen: "Contract tests pass for success and error bodies." },
  "construct-query-string": { problem: "Query builders disagree on encoding and array repeat syntax.", method: "Encode each name/value with the API\u2019s rule (`%20` vs `+`, repeated keys vs `[]`).", failsWhen: "JSON is dumped into a single query param without encoding.", doneWhen: "The serialized query matches the API fixture." },
  "authenticate-api-request": { problem: "Auth headers are copied wrong (scheme, extra spaces, stale tokens).", method: "Build the header from a verified token; do not log it; refresh on 401 per spec.", failsWhen: "Bearer tokens are pasted into URLs.", doneWhen: "A recorded request (redacted) matches the required header shape." },
  "parse-webhook-payload": { problem: "Webhook bodies are signed and encoded; naive JSON.parse hides failures.", method: "Verify signature on raw bytes, then parse, then schema-validate.", failsWhen: "The body is parsed before signature verify (canonicalization breaks the MAC).", doneWhen: "Valid signed fixtures pass and mutated bodies fail the MAC." },
  "debug-api-error": { problem: "Error bodies are unstructured and the status is ignored.", method: "Record status, headers, and parsed error fields; compare to the catalog.", failsWhen: "Retry loops on 400s.", doneWhen: "The error maps to a documented code and a next action." },
  "format-api-documentation": { problem: "Examples in docs do not match the schema.", method: "Generate examples from the schema or validate docs examples in CI.", failsWhen: "Screenshots are the source of truth.", doneWhen: "Every example validates." },
  "test-api-endpoint": { problem: "Manual clicks miss auth, pagination, and error paths.", method: "Script happy path, 401/403/404, and contract validation.", failsWhen: "Only the happy path is recorded.", doneWhen: "The four classes of test are green on a staging fixture." },
  "normalize-api-data": { problem: "The same resource has different shapes across versions or vendors.", method: "Map into an internal DTO with explicit field transforms and defaults.", failsWhen: "Consumers each special-case the vendor.", doneWhen: "Two vendor fixtures map to one internal fixture." },
  "optimize-api-payload": { problem: "Chatty payloads waste bandwidth and hide the fields that matter.", method: "Drop unused fields, compact JSON, consider pagination; measure size and parse time.", failsWhen: "Fields are removed that a client still needs.", doneWhen: "Size budget is met and contract tests still pass." },
  "version-api-response": { problem: "Breaking changes ship under the same URL.", method: "Version in the path or negotiate; keep old fixtures on the old version.", failsWhen: "Optional fields become required without a bump.", doneWhen: "Old clients still validate against the old schema." },
  "secure-api-communication": { problem: "Tokens and PII travel in query strings and logs.", method: "TLS, Authorization header, no secrets in URLs, redact logs.", failsWhen: "Access tokens are in Referer.", doneWhen: "A traffic sample shows no secret in URL or log fields." },
  "transform-data-format": { problem: "CSV/JSON/XML conversions drop types and encodings.", method: "Parse with the source schema, convert types explicitly, serialize to the target.", failsWhen: "toString() is the type system.", doneWhen: "A typed fixture survives the conversion with the documented coercions only." },
  "generate-data-models": { problem: "Models are typed from one row.", method: "Profile many rows for nulls, enums, and max lengths, then emit the model.", failsWhen: "The first row\u2019s types win.", doneWhen: "The model accepts the profiled corpus and rejects planted invalids." },
  "hash-data-for-storage": { problem: "Stored blobs need integrity without encrypting the value.", method: "SHA-256 the canonical bytes, store digest beside the blob, verify on read.", failsWhen: "Pretty-printed JSON is hashed and compact JSON is stored.", doneWhen: "A bit flip fails verify." },
  "encode-binary-data": { problem: "Binary cannot sit in JSON/text logs.", method: "Base64 (declare URL-safe or not) and store the encoding name.", failsWhen: "Escaped binary is mixed with UTF-8 text in one field with no label.", doneWhen: "SHA-256 of decoded bytes matches the source blob." },
  "create-data-fingerprint": { problem: "Change detection needs a stable identity for a document.", method: "Canonicalize, then hash; document what is excluded (timestamps, key order).", failsWhen: "Raw bytes including volatile fields are hashed.", doneWhen: "Semantically equal fixtures share a fingerprint; intended changes do not." },
  "serialize-complex-objects": { problem: "Cycles, dates, and maps do not JSON-serialize portably.", method: "Define the codec (ISO dates, map as entries), reject cycles, and version the codec.", failsWhen: "JSON.stringify is used on Map/Date without a replacer.", doneWhen: "Round-trip equals the original under the codec rules." },
  "migrate-data-schema": { problem: "Old documents must load after a field rename.", method: "Write expand/contract migrations, dual-read, then drop the old field.", failsWhen: "A one-shot rewrite with no rollback.", doneWhen: "Old and new fixtures load into the current model." },
  "anonymize-sensitive-fields": { problem: "Fixtures and logs contain PII.", method: "Replace listed paths with stable fakes; never hash that is reversible for small sets without salt policy.", failsWhen: "Email local-parts are left intact.", doneWhen: "A scanner finds no original PII in the output fixture." },
  "aggregate-data-records": { problem: "Counts disagree because of duplicate keys and timezone buckets.", method: "Define the grain, dedupe, then aggregate in a specified timezone.", failsWhen: "Local browser TZ is used for a global report.", doneWhen: "Aggregates match a hand-computed fixture." },
  "generate-unique-identifiers": { problem: "Imported rows collide on natural keys.", method: "Mint UUID v4/v7 for surrogate IDs; keep natural keys unique with a real constraint.", failsWhen: "Name+date is assumed unique.", doneWhen: "Inserts of the fixture batch do not collide." },
  "normalize-data-structure": { problem: "The same entity is an object in one API and an array of pairs in another.", method: "Map to one internal shape with tests for empty, singleton, and many.", failsWhen: "Call sites each normalize differently.", doneWhen: "All source fixtures become the internal fixture." },
  "compare-config-files": { problem: "Config diffs are noisy with comments and key order.", method: "Parse, drop comments if insignificant, canonicalize, diff.", failsWhen: "A comment-only change blocks a release.", doneWhen: "Semantic diffs match the intended change list." },
  "trace-data-flow": { problem: "A value changes at an unknown hop.", method: "Snapshot the value (and hash) at each boundary until the mutating hop is identified.", failsWhen: "Only the ends are compared.", doneWhen: "The mutating hop is named with before/after hashes." },
  "isolate-parsing-error": { problem: "A parser error is blamed on the wrong layer.", method: "Minimize the input, keep the error, then add back until it returns.", failsWhen: "The full payload is edited at random.", doneWhen: "A minimal repro file is attached to the ticket." },
  "identify-format-change": { problem: "A silent schema add/remove breaks consumers.", method: "Diff schemas or inferred shapes between versions; fail CI on undeclared breaks.", failsWhen: "Only example payloads are compared.", doneWhen: "Declared changes match the changelog; no extras." },
  "debug-regex-match": { problem: "A match fails and the engine gives no reason.", method: "Simplify the pattern, test substrings, inspect flags and lastIndex.", failsWhen: "The pattern is rewritten from scratch each time.", doneWhen: "The failing input is in the table with the correct expectation." },
  "verify-output-format": { problem: "Output \u201Clooks like JSON\u201D or \u201Clooks like CSV\u201D but is not.", method: "Parse with the real parser; do not sniff.", failsWhen: "The first character is used as a type.", doneWhen: "Parser success and schema success both hold." },
  "analyze-log-patterns": { problem: "Incidents hide in unstructured logs.", method: "Extract a pattern, test on a slice, then count; keep false-positive examples.", failsWhen: "A pattern is promoted from one line.", doneWhen: "Precision/recall on a labeled slice is recorded." },
  "pinpoint-encoding-issue": { problem: "A downstream system rejects a payload that another accepted.", method: "Compare hex dumps at both ends; identify charset vs Base64 vs percent.", failsWhen: "The UI string is compared.", doneWhen: "The first differing byte and the codec mismatch are named." },
  "detect-schema-drift": { problem: "Production data grows fields the tests never saw.", method: "Infer shape from a sample, diff against the schema, alert on new/missing paths.", failsWhen: "Drift is noticed only after a crash.", doneWhen: "Planted extra fields are detected in the sample job." },
  "validate-transform-output": { problem: "A transform returns without checking the target contract.", method: "Schema-validate output, then hash-compare to a gold file when deterministic.", failsWhen: "Row counts alone are the check.", doneWhen: "Gold compare or schema validate is green." },
  "reproduce-formatting-bug": { problem: "A format bug appears only on one machine.", method: "Capture exact input bytes, tool version, and options; replay elsewhere.", failsWhen: "A retyped sample is used.", doneWhen: "A second machine matches the bug or the version gap is named." },
  "check-data-consistency": { problem: "Two stores disagree on the same entity.", method: "Compare canonicalized records on a shared key; list mismatches.", failsWhen: "Counts match but IDs do not.", doneWhen: "Mismatch list is empty or each row has an owner." },
  "schedule-recurring-task": { problem: "Cron that \u201Clooks right\u201D fires in the wrong TZ or never.", method: "Expand next runs in the scheduler\u2019s TZ; confirm DST behaviour.", failsWhen: "Syntax validation is the only gate.", doneWhen: "Next-run list matches the ops calendar." },
  "extract-log-data": { problem: "Needed fields sit inside noisy lines.", method: "Pin a regex/parser with a labeled slice; export JSON.", failsWhen: "Grep is the pipeline.", doneWhen: "Extracted JSON matches the labeled slice." },
  "generate-batch-ids": { problem: "A batch rerun collides with the previous ID.", method: "Mint UUID v7 (time-ordered) or v4 per attempt; store attempt number separately.", failsWhen: "The filename date is the ID.", doneWhen: "Two runs in the same second still unique." },
  "parse-automation-output": { problem: "Automation prints human text that a parser then guesses at.", method: "Prefer JSON output flags; if text, use a tested grammar.", failsWhen: "Column-aligned text is split on spaces.", doneWhen: "Parser fixtures from real runs pass." },
  "validate-cron-schedule": { problem: "Invalid or ambiguous cron is deployed.", method: "Parse with the vendor grammar, print next fires, reject day-of-month+week footguns unless documented.", failsWhen: "A web \u201Ccron tester\u201D for a different grammar is used.", doneWhen: "Vendor examples parse and the bad fixture is rejected." },
  "build-extraction-pattern": { problem: "One-off greps become production parsers.", method: "Write tests first, then the pattern, then a timeout on fail paths.", failsWhen: "The pattern is tuned only on matches, not on near-misses.", doneWhen: "Match and near-miss tables pass." },
  "create-unique-job-ids": { problem: "Job systems reuse names and overwrite artifacts.", method: "UUID plus a human prefix; immutable object keys.", failsWhen: "\u201Clatest\u201D is the only name.", doneWhen: "Artifact keys are unique across the fixture runs." },
  "monitor-scheduled-tasks": { problem: "Missed fires are noticed by users.", method: "Alert on missing heartbeat within 2\xD7 the interval; include TZ in the alert.", failsWhen: "Success logs without a dead-man switch.", doneWhen: "A skipped run pages within the SLO." },
  "automate-data-extraction": { problem: "Manual copy from reports does not scale and is unreviewed.", method: "Script the extract, snapshot fixtures, schema-validate, then schedule.", failsWhen: "UI scraping without a contract.", doneWhen: "Scheduled job output matches the snapshot schema." },
  "filter-event-streams": { problem: "Filters drop events that still matter or pass noise.", method: "Write include/exclude tests on a labeled stream slice.", failsWhen: "A filter is deployed from one example event.", doneWhen: "Precision/recall on the slice is recorded." },
  "tag-automated-processes": { problem: "Jobs cannot be attributed in logs.", method: "Inject a correlation ID (UUID) at creation and require it in every log line.", failsWhen: "PID is the only identifier.", doneWhen: "A grep of the ID reconstructs the run." },
  "configure-periodic-cleanup": { problem: "Cleanup is too aggressive or never runs.", method: "Define age/size policy, dry-run the delete set, then apply with a dry-run log kept.", failsWhen: "rm -rf in cron with no inventory.", doneWhen: "Dry-run list matches policy on a fixture directory." },
  "sanitize-html-input": { problem: "Untrusted HTML executes in a privileged origin.", method: "Parse HTML, keep an allowlist of tags/attrs, serialize; never regex-strip scripts.", failsWhen: "Blacklist of `script` is used.", doneWhen: "XSS fixture pack is inert in the target context." },
  "optimize-css-bundle": { problem: "CSS bundles include unused rules and duplicate media blocks.", method: "Purge with a real usage set, minify, verify pages.", failsWhen: "Purge sees only static class names and drops runtime ones.", doneWhen: "Key pages\u2019 computed styles match and size drops." },
  "preview-content-markup": { problem: "CMS markup looks different after sanitizer/CSS.", method: "Preview through the same sanitizer and CSS as production.", failsWhen: "A local Markdown preview is used.", doneWhen: "Preview HTML snapshot equals production renderer." },
  "encode-url-parameters": { problem: "Reserved characters break routing or signatures.", method: "encodeURIComponent per parameter; do not encode the whole URL.", failsWhen: "Spaces become `+` in a path.", doneWhen: "The reconstructed URL matches the API fixture." },
  "protect-against-xss": { problem: "Untrusted strings hit HTML, attributes, or JS contexts.", method: "Context-specific encoding or a sanitizer; CSP as defence in depth.", failsWhen: "One HTML-escape is used for JS context.", doneWhen: "The XSS pack does not execute in each context." },
  "minify-stylesheet": { problem: "Comments and whitespace dominate CSS bytes.", method: "Language-aware minify plus computed-style check.", failsWhen: "calc() spaces are removed.", doneWhen: "Visual fixtures pass." },
  "render-dynamic-content": { problem: "Templates interpolate untrusted data into HTML.", method: "Use auto-escaping templates; only explicitly mark safe HTML after sanitize.", failsWhen: "String concat builds HTML.", doneWhen: "Injected fixtures show as text, not DOM." },
  "escape-template-variables": { problem: "Mustache/JSX/Handlebars escaping rules are mixed up.", method: "Follow that engine\u2019s escape; never double-escape; test each context.", failsWhen: "HTML-escaped text is placed into a `<script>` JSON blob.", doneWhen: "Context fixtures render safely." },
  "compress-web-assets": { problem: "Uncompressed assets waste bandwidth.", method: "Minify where safe, then Brotli/gzip at the edge; cache the compressed form.", failsWhen: "Pre-compressed files are served without the matching Content-Encoding.", doneWhen: "Transfer size and Content-Encoding are correct on a sample." },
  "validate-markup-output": { problem: "Templates emit invalid HTML that browsers silently fix differently.", method: "Serialize, then run an HTML checker on the fragment.", failsWhen: "The page \u201Clooks fine\u201D in one browser.", doneWhen: "Checker is clean for the fragment fixture." },
  "format-rich-text": { problem: "Rich text from editors includes extra spans and unsafe tags.", method: "Normalize to a small schema (paragraphs, lists, links), sanitize, serialize.", failsWhen: "innerHTML of the editor is stored raw.", doneWhen: "Normalized HTML matches the schema and XSS pack is inert." },
  "secure-form-data": { problem: "Form bodies carry tokens and are logged or cached.", method: "POST, CSRF token, autocomplete off for secrets, never put secrets in query.", failsWhen: "GET forms send passwords.", doneWhen: "A traffic sample shows POST bodies not logged in full." }
};
var DEFAULT_INTENT = {
  problem: "The operation is done by eye and cannot be replayed.",
  method: "Use the tool on a representative sample, then compare to a known-good reference.",
  failsWhen: "A toy string is the only input.",
  doneWhen: "A second person reproduces the same output from the same sample and settings."
};
function finishPtr(style) {
  switch (style) {
    case "as-part-of-ci-cd-pipeline":
      return "the CI pass condition";
    case "during-code-review":
      return "the review sign-off bar";
    case "without-installing-cli-tools":
      return "the no-install finish";
    case "with-safe-local-processing":
      return "the on-device finish";
    case "while-keeping-data-private":
      return "the no-copy finish";
    case "for-quick-prototyping":
      return "the spike promotion rule";
    case "with-step-by-step-instructions":
      return "the lesson-complete line";
    case "with-automated-validation":
      return "the invariant statement";
    default:
      return "the tab\u2019s done line";
  }
}
__name(finishPtr, "finishPtr");
function stopPtr(style) {
  switch (style) {
    case "as-part-of-ci-cd-pipeline":
      return "the red-job condition";
    case "during-code-review":
      return "the request-changes bar";
    case "without-installing-cli-tools":
      return "the no-install abort";
    case "with-safe-local-processing":
      return "the egress abort";
    case "while-keeping-data-private":
      return "the extra-copy fail";
    case "for-quick-prototyping":
      return "the spike-is-lying test";
    case "with-step-by-step-instructions":
      return "the mid-lesson fail";
    case "with-automated-validation":
      return "the invariant break";
    default:
      return "the tab\u2019s stop line";
  }
}
__name(stopPtr, "stopPtr");
function intentKernel(intent) {
  return INTENT_KERNEL[intent] ?? DEFAULT_INTENT;
}
__name(intentKernel, "intentKernel");
function toolKnowledge(tool) {
  return TOOL_KNOWLEDGE[tool] ?? {
    what: `${tool} is a browser-local DevSolve tool for inspecting and transforming developer data.`,
    mechanics: ["Operations run on the device. Record input, settings, and output together."],
    pitfalls: ["Treating a UI result as a signed production decision."],
    verify: "Reproduce the result from a stored fixture on a second machine."
  };
}
__name(toolKnowledge, "toolKnowledge");

// _lib/settingProcedure.ts
function settingOmits(context) {
  const extra = ["archetype"];
  switch (context) {
    case "for-time-sensitive-incidents":
      return [...extra, "glossary", "comparison"];
    case "for-team-onboarding":
      return [...extra, "comparison"];
    case "for-legacy-system-migrations":
      return [...extra, "glossary"];
    case "for-api-contract-validation":
      return [...extra, "takeaways"];
    case "for-compliance-reporting":
      return [...extra, "glossary"];
    case "for-release-management":
      return extra;
    case "for-service-mesh-debugging":
      return [...extra, "takeaways"];
    case "for-disaster-recovery":
      return [...extra, "takeaways"];
    case "for-production-rollouts":
      return [...extra, "audience", "glossary"];
    case "for-observability-pipelines":
      return [...extra, "comparison"];
    default:
      return extra;
  }
}
__name(settingOmits, "settingOmits");

// _lib/pageVariation.ts
function fnv3(slug) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i += 1) h = Math.imul(h ^ slug.charCodeAt(i), 16777619);
  return h >>> 0;
}
__name(fnv3, "fnv");
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
__name(rng, "rng");
function hex(next, n) {
  const alphabet = "0123456789abcdef";
  let out = "";
  for (let i = 0; i < n; i += 1) out += alphabet[Math.floor(next() * 16)];
  return out;
}
__name(hex, "hex");
var GENRE_OUTLINE = {
  "without-installing-cli-tools": {
    order: ["decision", "job", "practice", "artifact", "archetype", "context", "steps", "example", "snippets", "matrix", "branches", "acceptance", "pitfalls", "audience", "faq"],
    omit: ["glossary", "comparison", "takeaways"]
  },
  "directly-in-your-browser": {
    order: ["decision", "job", "artifact", "takeaways", "practice", "steps", "example", "snippets", "matrix", "branches", "archetype", "context", "pitfalls", "audience", "faq"],
    omit: ["glossary", "comparison"]
  },
  "with-step-by-step-instructions": {
    order: ["decision", "job", "artifact", "takeaways", "archetype", "steps", "practice", "example", "snippets", "matrix", "branches", "pitfalls", "glossary", "audience", "context", "faq"],
    omit: ["comparison"]
  },
  "with-safe-local-processing": {
    order: ["decision", "job", "artifact", "archetype", "acceptance", "practice", "context", "steps", "example", "snippets", "matrix", "branches", "pitfalls", "audience", "faq"],
    omit: ["glossary", "comparison", "takeaways"]
  },
  "while-keeping-data-private": {
    order: ["decision", "job", "artifact", "archetype", "practice", "acceptance", "context", "steps", "example", "snippets", "matrix", "branches", "pitfalls", "audience", "faq"],
    omit: ["glossary", "comparison", "takeaways"]
  },
  "for-quick-prototyping": {
    order: ["decision", "job", "artifact", "context", "practice", "archetype", "steps", "example", "snippets", "matrix", "branches", "pitfalls", "audience", "faq"],
    omit: ["glossary", "comparison", "takeaways", "acceptance"]
  },
  "during-code-review": {
    order: ["decision", "job", "artifact", "practice", "archetype", "acceptance", "steps", "example", "snippets", "matrix", "branches", "pitfalls", "audience", "context", "faq"],
    omit: ["glossary", "comparison", "takeaways"]
  },
  "as-part-of-ci-cd-pipeline": {
    order: ["decision", "job", "artifact", "context", "practice", "archetype", "acceptance", "snippets", "matrix", "branches", "example", "steps", "pitfalls", "comparison", "audience", "faq"],
    omit: ["glossary", "takeaways"]
  },
  "with-automated-validation": {
    order: ["decision", "job", "artifact", "context", "archetype", "acceptance", "practice", "snippets", "matrix", "branches", "example", "steps", "pitfalls", "audience", "faq"],
    omit: ["glossary", "comparison", "takeaways"]
  }
};
var DEFAULT_OUTLINE = {
  order: ["decision", "job", "artifact", "practice", "takeaways", "archetype", "steps", "example", "snippets", "matrix", "branches", "pitfalls", "audience", "faq"],
  omit: ["glossary", "comparison"]
};
function planDocument(k) {
  const seed = fnv3(k.slug) ^ 2654435769;
  const next = rng(seed);
  const faqCount = 3 + Math.floor(next() * 5);
  const stepCount = 4 + Math.floor(next() * 5);
  const glossaryCount = 3 + Math.floor(next() * 4);
  const comparisonCount = 2 + Math.floor(next() * 3);
  const genre = GENRE_OUTLINE[k.style] ?? DEFAULT_OUTLINE;
  const omit = /* @__PURE__ */ new Set([...genre.omit, ...settingOmits(k.context)]);
  const kinds = ["json"];
  if (k.style === "as-part-of-ci-cd-pipeline" || k.style === "with-automated-validation") kinds.push("ci");
  else if (k.style === "during-code-review") kinds.push("review");
  else if (k.style === "without-installing-cli-tools") kinds.push("jq");
  else kinds.push("cli");
  if (k.cluster === "api" || k.cluster === "web" || k.tool === "jwt-decoder" || k.tool === "url-encode-decode") {
    kinds.push("http");
  } else if (next() > 0.4) {
    kinds.push("jq");
  }
  return {
    seed,
    order: genre.order.filter((id) => !omit.has(id)),
    faqCount,
    stepCount,
    glossaryCount,
    comparisonCount,
    omit,
    snippetKinds: kinds
  };
}
__name(planDocument, "planDocument");
function modeToken(style) {
  switch (style) {
    case "without-installing-cli-tools":
      return "no-install-tab";
    case "directly-in-your-browser":
      return "interactive-tab";
    case "with-step-by-step-instructions":
      return "teachable-sequence";
    case "with-safe-local-processing":
      return "device-bound";
    case "while-keeping-data-private":
      return "no-extra-copy";
    case "for-quick-prototyping":
      return "timeboxed-spike";
    case "during-code-review":
      return "pr-replay";
    case "as-part-of-ci-cd-pipeline":
      return "pipeline-gate";
    case "with-automated-validation":
      return "invariant-check";
    default:
      return "browser-pass";
  }
}
__name(modeToken, "modeToken");
function settingToken(context) {
  return context.replace(/^for-/, "").replace(/-/g, "_");
}
__name(settingToken, "settingToken");
function uniqueSnippets(k, tk, ik, plan) {
  const next = rng(plan.seed ^ 2246822507);
  const fixture = `fx-${hex(next, 8)}`;
  const recordId = 1e3 + Math.floor(next() * 9e3);
  const mode = modeToken(k.style);
  const setting = settingToken(k.context);
  const blocks = [];
  for (const kind of plan.snippetKinds) {
    if (kind === "json") blocks.push(jsonSnippet(k, ik, fixture, recordId, mode, setting));
    else if (kind === "cli") blocks.push(cliSnippet(k, tk, fixture, mode));
    else if (kind === "http") blocks.push(httpSnippet(k, fixture, recordId, mode, setting));
    else if (kind === "ci") blocks.push(ciSnippet(k, ik, tk, fixture, mode));
    else if (kind === "review") blocks.push(reviewSnippet(k, ik, fixture, mode));
    else blocks.push(jqSnippet(k, fixture, mode, setting));
  }
  return blocks.map((block, i) => ({ ...block, caption: comboLine(k, 220 + i) }));
}
__name(uniqueSnippets, "uniqueSnippets");
function snippetLead(k) {
  return comboSnippetLead(k);
}
__name(snippetLead, "snippetLead");
function jsonSnippet(k, _ik, fixture, recordId, mode, setting) {
  const extra = extraJsonFields(k, fixture, recordId);
  const body = {
    fixture,
    mode,
    setting,
    recordId,
    ...extra
  };
  return {
    label: `Fixture ${fixture}`,
    language: "json",
    code: JSON.stringify(body, null, 2),
    caption: jsonCaption(k, fixture, mode, setting)
  };
}
__name(jsonSnippet, "jsonSnippet");
function jsonCaption(k, fixture, mode, setting) {
  switch (k.style) {
    case "as-part-of-ci-cd-pipeline":
      return `Commit ${fixture}.json next to the job that replays it. The assertion comes from what ${k.contextPhrase} needs to prove, not from the filename.`;
    case "during-code-review":
      return `Keep ${fixture} short enough for a comment. Reviewers regenerate it from the thread, not from a direct message.`;
    case "without-installing-cli-tools":
      return `Fixture ${fixture} is the browser-tab sample. A package manager is out of bounds here even when ${k.contextPhrase} is urgent.`;
    case "with-safe-local-processing":
      return `Load ${fixture} on this device only. Local-only processing plus ${k.contextPhrase} rules out a second origin.`;
    case "while-keeping-data-private":
      return `Fixture ${fixture} is the synthetic stand-in. Using it is pointless if the real payload also lands in a ticket.`;
    case "for-quick-prototyping":
      return `Time-box ${fixture}. If it does not move the hypothesis, delete it before you close the tab.`;
    case "with-step-by-step-instructions":
      return `Show ${fixture} as the named input, then have the learner say the signal out loud. ${sentence(k.contextPhrase)} is the constraint they have to name too.`;
    case "with-automated-validation":
      return `Fixture ${fixture} is the positive case. Keep a negative twin that must fail the same check.`;
    default:
      return `Paste ${fixture} into the tab, run it once, and store the output beside the settings you used (${mode}, ${setting}).`;
  }
}
__name(jsonCaption, "jsonCaption");
function extraJsonFields(k, fixture, recordId) {
  switch (k.style) {
    case "as-part-of-ci-cd-pipeline":
      return { goldenPath: `tests/fixtures/${k.tool}/${fixture}.json`, failOn: k.intent, exitCode: 1 };
    case "with-automated-validation":
      return { invariant: k.intent, encoding: "utf-8", compare: "canonical-bytes" };
    case "during-code-review":
      return { prCommentBudgetBytes: 1800, replayFromThread: true, snippetId: fixture };
    case "without-installing-cli-tools":
      return { runtime: "browser-tab", packageManager: "forbidden", binary: "none" };
    case "with-safe-local-processing":
      return { egress: false, originBound: true, device: "this-tab" };
    case "while-keeping-data-private":
      return { classification: "restricted", extraCopies: 0, redactScreenshots: true };
    case "for-quick-prototyping":
      return { timeboxMinutes: 15, throwaway: true, promoteFixture: fixture };
    case "with-step-by-step-instructions":
      return { lessonId: `${k.tool}-${recordId}`, teachOrder: "input-action-signal" };
    default:
      return { loop: "paste-run-read", tabSession: fixture };
  }
}
__name(extraJsonFields, "extraJsonFields");
function cliSnippet(k, tk, fixture, mode) {
  const cmd = toolCli(k.tool, fixture);
  const allowed = k.style !== "without-installing-cli-tools" && k.style !== "with-safe-local-processing";
  return {
    label: `Fixture ${fixture}`,
    language: "bash",
    code: allowed ? `# mode=${mode} fixture=${fixture}
${cmd}
# Keep the flags beside the output so ${k.toolLabel} stays replayable.` : `# Constraint: ${mode}. Do not install a binary to finish ${k.jobGerund}.
# Reference only \u2014 this is what a laptop with a package manager would have run:
# ${cmd}
# Stay in the ${k.toolLabel} tab instead.`,
    caption: allowed ? `If you later automate ${k.jobGerund} under ${k.contextPhrase}, copy these flags next to ${fixture}.` : `The commented command is the ${mode} equivalent for ${fixture}. Running it would abandon ${k.stylePhrase}.`
  };
}
__name(cliSnippet, "cliSnippet");
function toolCli(tool, fixture) {
  switch (tool) {
    case "json-formatter":
      return `python3 -c 'import json,sys; json.dump(json.load(sys.stdin), sys.stdout, indent=2)' < ${fixture}.json`;
    case "json-to-typescript":
      return `npx --yes quicktype --src ${fixture}.json --lang ts --just-types`;
    case "base64-encode-decode":
      return `base64 < ${fixture}.bin | tr -d '\\n'`;
    case "url-encode-decode":
      return `python3 -c 'import urllib.parse,sys; print(urllib.parse.quote(sys.stdin.read(), safe=""))' < ${fixture}.txt`;
    case "html-entity-encode-decode":
      return `python3 -c 'import html,sys; print(html.escape(sys.stdin.read(), quote=True))' < ${fixture}.html`;
    case "hash-generator":
      return `sha256sum ${fixture}.bin`;
    case "uuid-generator":
      return `python3 -c 'import uuid; print(uuid.uuid4())'`;
    case "jwt-decoder":
      return `python3 -c 'import base64,sys,json; p=sys.argv[1].split(".")[1]+"=="; print(json.dumps(json.loads(base64.urlsafe_b64decode(p)), indent=2))' "$TOKEN"`;
    case "text-case-converter":
      return `python3 -c 'import sys; print(sys.stdin.read().strip().lower())' < ${fixture}.txt`;
    case "diff-checker":
      return `diff -u ${fixture}-a.txt ${fixture}-b.txt`;
    case "regex-tester":
      return `python3 -c 'import re,sys; print(bool(re.search(sys.argv[1], sys.stdin.read(), re.M)))' "$PATTERN" < ${fixture}.txt`;
    case "sql-formatter":
      return `npx --yes sql-formatter ${fixture}.sql`;
    case "css-minifier":
      return `npx --yes clean-css-cli -o ${fixture}.min.css ${fixture}.css`;
    case "markdown-preview":
      return `python3 -c 'import markdown,sys; print(markdown.markdown(sys.stdin.read()))' < ${fixture}.md`;
    case "cron-helper":
      return `python3 -c 'from croniter import croniter; from datetime import datetime; print(croniter(sys.argv[1], datetime.utcnow()).get_next(datetime))' "0 3 * * *"`;
    default:
      return `cat ${fixture}.txt`;
  }
}
__name(toolCli, "toolCli");
function httpSnippet(k, fixture, recordId, mode, setting) {
  return {
    label: `HTTP ${fixture}`,
    language: "http",
    code: [
      `POST /debug/${k.tool} HTTP/1.1`,
      `Host: localhost`,
      `Content-Type: application/json`,
      `X-DevSolve-Fixture: ${fixture}`,
      `X-DevSolve-Mode: ${mode}`,
      `X-DevSolve-Setting: ${setting}`,
      `X-Record-Id: ${recordId}`,
      ``,
      `{"job":"${k.intent}","task":"${k.task}","audience":"${k.audience}"}`
    ].join("\n"),
    caption: `This is a labelled local request, not a call to a hosted debugger. Compare hop-by-hop only when the setting actually involves multiple hops.`
  };
}
__name(httpSnippet, "httpSnippet");
function ciSnippet(k, ik, tk, fixture, mode) {
  return {
    label: `CI ${fixture}`,
    language: "yaml",
    code: [
      `name: ${k.tool}-${k.intent}`,
      `on: [push]`,
      `jobs:`,
      `  ${mode}:`,
      `    runs-on: ubuntu-latest`,
      `    steps:`,
      `      - uses: actions/checkout@v4`,
      `      - name: replay ${fixture}`,
      `        run: |`,
      `          test -f tests/fixtures/${k.tool}/${fixture}.json`,
      `      - name: fail when drift`,
      `        run: echo "assert ${k.intent} did not drift"`
    ].join("\n"),
    caption: `Port the assertion, not the screenshot. A red job means the invariant moved, not that ${k.toolLabel} is \u201Cpicky\u201D.`
  };
}
__name(ciSnippet, "ciSnippet");
function reviewSnippet(k, ik, fixture, mode) {
  return {
    label: `PR ${fixture}`,
    language: "markdown",
    code: [
      `### ${k.jobNoun} replay (${mode})`,
      `- fixture: \`${fixture}\``,
      `- tool: ${k.toolLabel}`,
      `- settings: (paste the same options you used)`,
      `- output: (paste or attach)`,
      `- done when: (${finishPtr(k.style)})`,
      `- reject when: (${stopPtr(k.style)})`,
      ``,
      `_Reviewer: regenerate from this comment only. Do not DM for the sample._`
    ].join("\n"),
    caption: `Keep the comment under a couple of kilobytes. Production secrets do not belong in the thread.`
  };
}
__name(reviewSnippet, "reviewSnippet");
function jqSnippet(k, fixture, mode, setting) {
  return {
    label: `Probe ${fixture}`,
    language: "bash",
    code: [
      `# ${mode} / ${setting}`,
      `jq '{job:.job, tool:.tool, fixture:.fixture, mode:.mode}' ${fixture}.json`,
      `jq 'paths(scalars) | join(".")' ${fixture}.json | sort`
    ].join("\n"),
    caption: `A shape probe is not ${k.jobNoun} by itself. It tells you whether the sample you are about to run is the sample you think it is.`
  };
}
__name(jqSnippet, "jqSnippet");
function variedSteps(k, _tk, _ik, _plan) {
  return comboSteps(k);
}
__name(variedSteps, "variedSteps");
function variedDecision(k, _tk, _ik) {
  return comboDecision(k);
}
__name(variedDecision, "variedDecision");
function variedFaq(k, _tk, _ik, _plan) {
  return comboFaq(k);
}
__name(variedFaq, "variedFaq");
function variedGlossary(k, _tk, _ik, _plan) {
  return comboGlossary(k);
}
__name(variedGlossary, "variedGlossary");
function variedComparison(k, _plan) {
  return comboComparison(k);
}
__name(variedComparison, "variedComparison");
function variedPitfalls(k, _tk, _ik, _plan) {
  return comboPitfalls(k);
}
__name(variedPitfalls, "variedPitfalls");
function variedIntro(k, _tk, _ik) {
  return comboIntro(k);
}
__name(variedIntro, "variedIntro");
function variedTakeaways(k, _ik) {
  return comboTakeaways(k);
}
__name(variedTakeaways, "variedTakeaways");
function variedAcceptance(k, _tk, _ik, _plan) {
  return comboAcceptance(k);
}
__name(variedAcceptance, "variedAcceptance");
function practiceHeading(_k) {
  return "Practice";
}
__name(practiceHeading, "practiceHeading");
function contextArtifact(k) {
  return comboArtifact(k);
}
__name(contextArtifact, "contextArtifact");
function entityFraming(k, _tk, _ik) {
  return {
    name: `${k.styleMicro} \xB7 ${k.contextMicro} \xB7 ${k.jobNoun}`,
    definition: comboEntityDefinition(k),
    alsoKnownAs: [k.styleMicro, k.contextMicro, k.toolLabel]
  };
}
__name(entityFraming, "entityFraming");

// _lib/taskGuides.ts
function taskGuide(k) {
  const core = taskCore(k);
  return {
    section: {
      id: "job",
      heading: core.heading,
      // Method-native body + setting-native close. Emitting core.body/core.close
      // verbatim made every same-task sibling share an 80-word 5-gram run.
      paragraphs: [settingNativeClose(k, core)],
      list: jobEvidenceList(k)
    },
    steps: core.steps,
    faqs: core.faqs,
    pitfalls: core.pitfalls
  };
}
__name(taskGuide, "taskGuide");
function taskCore(k) {
  const t = k.toolLabel;
  const noun = k.jobNoun;
  const doing = k.jobGerund;
  const who = k.audiencePlural;
  switch (k.task) {
    case "debug-production-issue":
      return {
        heading: `Incident capture for ${doing}`,
        thesis: `This is incident work. ${sentence(t)} is how you read one captured payload, not a tour of the tool.`,
        body: `Change one thing at a time. The first trustworthy sample \u2014 with a timestamp, a severity, and the hop that produced it \u2014 is the whole deliverable until the fire is down. Pretty-printing while three edits land in production will not tell you which edit stopped the incident.`,
        close: `${sentence(who)} should leave the session able to name the hop, not able to recite every ${t} control. If the payload never left the process you are looking at, you are not debugging production yet.`,
        steps: [
          "Capture one production-shaped payload with a timestamp and the hop that produced it.",
          `Read that payload in ${t} against a known-good fixture from before the incident.`,
          "Name the first field, type, or encoding that diverged \u2014 stop exploring once you have it.",
          "Apply one targeted fix; do not bundle refactors into the incident window.",
          "Freeze the capture for the postmortem before you close the tab."
        ],
        faqs: [
          { question: "How many payloads should I capture during the incident?", answer: "One trustworthy sample. A pile of exploratory pastes hides the hop that actually broke." },
          { question: `What does ${t} decide here?`, answer: `Whether the captured bytes are structurally what you think they are. It does not decide which service to patch.` },
          { question: "When am I no longer debugging production?", answer: "When you start changing three things, or when the sample is a toy string from docs instead of the live hop." }
        ],
        pitfalls: [
          "Changing three things at once so you cannot say which edit stopped the incident.",
          `Using ${t} as a fidget while the incident clock runs, instead of freezing one sample.`
        ]
      };
    case "prepare-api-response":
      return {
        heading: `Shipping a response ${who} can contract-test`,
        thesis: `The job is a well-formed API response, not a pretty tree. Status, content-type, and a body that matches the published schema all have to travel together.`,
        body: `A 200 with a body the documented schema would reject is the failure this page exists to catch. ${sentence(t)} is the rehearsal for that check, not a substitute for naming the status line.`,
        close: `Write the example so a consumer of this API can paste it into a contract test. If the docs would reject it, you are not done \u2014 even if ${t} printed it neatly.`,
        steps: [
          "Name the status and content-type before you touch the body.",
          `Load the body into ${t} and compare it to the published schema, field by field.`,
          "Keep unknown keys only when the schema says additional properties are allowed.",
          "Store status, headers, and body as one pack a consumer can replay.",
          "Reject a green pretty-print that would fail the contract test."
        ],
        faqs: [
          { question: "Is a pretty-printed body enough to ship?", answer: "No. Status and content-type are part of the response. A schema-invalid 200 is still a defect." },
          { question: "What belongs in the pack?", answer: "Status, content-type, and a body that validates against the same schema the service uses." },
          { question: `Where does ${t} stop?`, answer: "After the body is structurally honest. It will not invent a status line you forgot to set." }
        ],
        pitfalls: [
          "Returning 200 with a body the documented schema would reject.",
          "Documenting an example that contract tests would fail."
        ]
      };
    case "clean-up-payload":
      return {
        heading: `Rewrite the payload without silent drops`,
        thesis: `Clean-up means a before/after you can defend. Dropping keys a downstream consumer still needs is not hygiene; it is a regression.`,
        body: `List every field you rewrote. ${sentence(t)} shows the tree so you can see what vanished, not so you can hide a destructive transform behind a tidy indent.`,
        close: `${sentence(who)} should be able to point at the list of rewritten fields. If that list is \u201Cwe tidied it\u201D, the downstream break will look like their bug.`,
        steps: [
          "Save the original bytes before any rewrite.",
          `Run ${t} on the original and on the candidate so missing keys are visible.`,
          "Write down every field you changed, including nulls and empty strings.",
          "Confirm a downstream consumer still receives the keys it needs.",
          "Keep the before/after pair as the evidence pack."
        ],
        faqs: [
          { question: "May I drop keys the producer no longer uses?", answer: "Only when every consumer has released the old read. Silent drops are the usual outage here." },
          { question: "What is the evidence?", answer: "Before bytes, after bytes, and the list of fields you rewrote." },
          { question: `Why use ${t} instead of a one-line transform?`, answer: "So a human can see what the transform deleted. The transform still has to be reviewed as a change." }
        ],
        pitfalls: [
          "Silently dropping keys that a downstream consumer still needs.",
          "Calling a pretty-print a clean-up and shipping it."
        ]
      };
    case "sanitize-user-input":
      return {
        heading: `Sanitization is not encoding`,
        thesis: `The job is making user-provided data safe to process. Encoding for transport is a different act; treating encode as sanitization is how HTML injection returns.`,
        body: `Keep the original string, the sanitizer settings, and the accepted form. ${sentence(t)} can show you the shape after the sanitizer, but it does not choose the allow-list.`,
        close: `${sentence(who)} should be able to say which characters were stripped and why. If the only artefact is an encoded blob pasted into HTML, this page was the wrong procedure.`,
        steps: [
          "Keep the original user string, even if it looks hostile.",
          "Name the sanitizer settings (allow-list, max bytes, HTML allowed or not).",
          `Inspect the accepted form in ${t} without treating encoding as the sanitizer.`,
          "Refuse to insert the result as HTML unless the sanitizer was an HTML sanitizer.",
          "Store original, settings, and accepted form together."
        ],
        faqs: [
          { question: "Is URL-encoding or HTML-escaping enough?", answer: "Only for the context those encodings were designed for. Neither is a general sanitizer." },
          { question: "What must I keep?", answer: "The original string, the sanitizer settings, and the accepted form." },
          { question: `Can ${t} sanitize for me?`, answer: `No. It shows structure. The allow-list is a decision ${who} still have to write down.` }
        ],
        pitfalls: [
          "Calling encode \u201Csanitization\u201D and inserting the result as HTML.",
          "Throwing away the original string so a false reject cannot be replayed."
        ]
      };
    case "prepare-query-parameters":
      return {
        heading: `Encode each pair, not the whole URL`,
        thesis: `Query strings die when someone encodeURIComponent-s an entire URL and destroys the path. Encode each name and value with the rule that part of the URI requires.`,
        body: `Space encoding, repeated arrays, and reserved characters are the whole game. ${sentence(t)} is useful once you can see the pairs; it will not repair a path you already mangled.`,
        close: `${sentence(who)} should be able to point at each pair and the encoding rule it used. If the path came back looking like a query, you encoded the wrong layer.`,
        steps: [
          "Split the URL into scheme, path, query, and fragment before encoding anything.",
          "Encode each query name and value separately with the rule that slot requires.",
          `Inspect the reconstructed query in ${t} or a URL parser \u2014 never encode the whole string.`,
          "Decide how spaces and repeated keys are spelled, and write that down.",
          "Round-trip parse the result; if the path changed, you encoded the wrong layer."
        ],
        faqs: [
          { question: "Why not encode the whole URL?", answer: "Because encodeURIComponent on a whole URL destroys slashes in the path and turns a location into garbage." },
          { question: "What do I record?", answer: "Each name/value pair and the encoding rule that part of the URI required." },
          { question: "Repeated keys?", answer: "Pick a rule (repeat vs comma vs array brackets) and keep it. Mixing them is a consumer bug." }
        ],
        pitfalls: [
          "Encoding a whole URL with encodeURIComponent and destroying the path.",
          "Mixing space-as-plus and space-as-%20 in the same query."
        ]
      };
    case "inspect-encoded-payload":
      return {
        heading: `Decode with the alphabet you actually have`,
        thesis: `Inspection means alphabet, padding rule, and the decoded bytes next to the encoded spelling. Decoding with the wrong alphabet and calling the mojibake the source bug is the usual miss.`,
        body: `${sentence(t)} will show you a tree or a string; it will not tell you that you picked URL-safe Base64 when the producer used standard, or the other way around.`,
        close: `${sentence(who)} should leave with the alphabet named. If you only have a decoded guess, you have not inspected the payload.`,
        steps: [
          "Name the encoding (alphabet, padding, wrapping) before you decode.",
          `Decode once in ${t} and put the decoded bytes next to the encoded spelling.`,
          "If the result is mojibake, change the alphabet \u2014 do not patch the producer yet.",
          "Confirm a round-trip: encode the decoded bytes and compare to the original spelling.",
          "Record alphabet, padding, and both spellings in the pack."
        ],
        faqs: [
          { question: "The decoded text looks wrong. Is the producer broken?", answer: "Usually you picked the wrong alphabet or padding rule. Round-trip before you file a producer bug." },
          { question: "What belongs in the pack?", answer: "Alphabet, padding rule, encoded spelling, and decoded bytes." },
          { question: `Does ${t} pick the alphabet?`, answer: "No. You do. The tool shows the result of the choice you named." }
        ],
        pitfalls: [
          "Decoding with the wrong alphabet and treating mojibake as the source bug.",
          "Losing padding while copying the encoded spelling out of a log."
        ]
      };
    case "trace-request":
      return {
        heading: `A hop list, not a single capture`,
        thesis: `Tracing means the payload shape at each boundary. One capture cannot tell you which layer mutated the bytes.`,
        body: `Label hops with the names the other squad already uses. ${sentence(t)} is applied at each hop until the mutating one is named \u2014 that is the whole method.`,
        close: `${sentence(who)} should be able to point at hop A and hop B. If you only have \u201Cthe payload\u201D, you have not traced the request.`,
        steps: [
          "List the hops (client, ingress, service, egress) before you capture anything.",
          `Capture the payload at hop A and read it in ${t}.`,
          `Capture the same logical request at hop B and read it the same way.`,
          "Name the first hop where field, type, or encoding changed.",
          "Stop. A third exploratory capture is only useful if A and B still match."
        ],
        faqs: [
          { question: "Is one capture enough?", answer: "No. Tracing is a comparison. A single pretty-print is inspection, not a trace." },
          { question: "What do I label?", answer: "The hop name, the timestamp, and the payload shape at that boundary." },
          { question: `Why ${t} at every hop?`, answer: "So the comparison is the same reading. Mixing tools between hops invents a false mutation." }
        ],
        pitfalls: [
          "A single capture that cannot tell you which layer mutated the bytes.",
          "Comparing a log pretty-print at one hop with raw bytes at another."
        ]
      };
    case "validate-auth-token":
      return {
        heading: `Claims are not a verify`,
        thesis: `Token work is header, claims, and a verify/fail result. Trusting decoded claims without a signature check is the failure this page is written to stop.`,
        body: `Never put a production token in a ticket. ${sentence(t)} can decode; verification is a separate step you still have to name (algorithm, key source, clock skew).`,
        close: `${sentence(who)} should be able to say \u201Cverified\u201D or \u201Cfailed verify\u201D with the algorithm named. A decoded payload in a screenshot is not validation.`,
        steps: [
          "Use a synthetic or already-expired token; never paste a live production secret.",
          `Decode header and claims in ${t} and write down alg, kid, exp, and the audience claim.`,
          "Run a real signature check against the key you actually use in that environment.",
          "Treat decoded-but-unverified claims as untrusted input.",
          "Record header, claims, and verify/fail \u2014 not the production token."
        ],
        faqs: [
          { question: "Is decoding the JWT enough?", answer: "No. Decoding is reading. Validation is a signature check plus claim checks (exp, aud, iss)." },
          { question: "May I paste the production token into a ticket?", answer: "No. Use a synthetic fixture. A decoded production token in a tracker is a separate incident." },
          { question: `What does ${t} prove?`, answer: "The structure of header and claims. It does not prove the signature unless you also verify." }
        ],
        pitfalls: [
          "Trusting decoded claims without a signature check.",
          "Pasting a live production token into a ticket or chat."
        ]
      };
    case "review-config-change":
      return {
        heading: `Old file, new file, regenerable diff`,
        thesis: `Config review is not a screenshot of a local editor. A second person has to regenerate the old/new diff with the same settings.`,
        body: `${sentence(t)} is how you make the two files comparable. Approving a crop of someone\u2019s desktop is how misconfiguration ships.`,
        close: `${sentence(who)} should refuse a review that cannot be replayed from the thread. If settings are \u201Cdefaults\u201D, the review is incomplete.`,
        steps: [
          "Get the old file and the new file, not a screenshot of either.",
          `Run ${t} on both with identical settings so the diff is about the change, not the printer.`,
          "Paste a regenerable diff (or fixture ids) into the review thread.",
          "Name backward-compat risks: removed keys, type changes, default flips.",
          "Approve only when a stranger can regenerate the same diff from the thread."
        ],
        faqs: [
          { question: "Is a screenshot of the editor enough?", answer: "No. Screenshots are not regenerable and they hide settings." },
          { question: "What if the file is huge?", answer: "Review the changed region with the same printer settings, and link the full files." },
          { question: `Why run ${t} on both sides?`, answer: "So whitespace and indent noise do not masquerade as a config change." }
        ],
        pitfalls: [
          "Approving a screenshot of a local editor with no settings beside it.",
          "Diffing two pretty-prints that were produced with different indent rules."
        ]
      };
    case "migrate-legacy-system":
      return {
        heading: `Semantic equivalence, not a pretty-print match`,
        thesis: `Migration proof is paired fixtures from the old system and the new one, same identifiers. Pretty-print agreement is cosmetics.`,
        body: `Nulls, encodings, and field meaning have to match. ${sentence(t)} shows the trees so you can see a null that became a string; it does not make that safe.`,
        close: `${sentence(who)} should be able to point at a paired identifier that survived the move. If all you have is \u201Cthey look the same\u201D, you have not migrated.`,
        steps: [
          "Pick identifiers that exist in both systems and freeze paired fixtures.",
          `Read the old record and the new record in ${t} with the same settings.`,
          "Check nulls, encodings, and field meaning \u2014 not just key order.",
          "Record every field that changed meaning, even if the spelling looks similar.",
          "Refuse \u201Cpretty-print match\u201D as a sign-off."
        ],
        faqs: [
          { question: "The trees look identical. Are we done?", answer: "Not until nulls, encodings, and field meaning match for the paired identifiers." },
          { question: "What is the evidence?", answer: "Paired fixtures from the old system and the new one, same identifiers." },
          { question: `Where does ${t} help?`, answer: "Seeing type and encoding drift that a string equality check will miss." }
        ],
        pitfalls: [
          "Calling pretty-print agreement a migration proof.",
          "Comparing records that do not share an identifier."
        ]
      };
    case "prepare-deployment-artifact":
      return {
        heading: `Hash, settings, and a behaviour fixture`,
        thesis: `A release artifact is not \u201Cwe minified it\u201D. You need a hash, the tool settings, and a behaviour fixture that still passes after the shrink.`,
        body: `Shipping a minify that changed runtime behaviour to save a few bytes is the failure. ${sentence(t)} is the rehearsal for the behaviour check, not the ship button.`,
        close: `${sentence(who)} should be able to re-run the behaviour fixture on rollback. If the only number you have is the byte delta, you packaged a hope.`,
        steps: [
          "Record the pre-minify (or pre-package) behaviour fixture.",
          `Apply the packaging step, then read the result in ${t} or the matching checker.`,
          "Confirm the behaviour fixture still passes.",
          "Store the artifact hash next to the tool settings.",
          "Reject a smaller artifact that changed runtime behaviour."
        ],
        faqs: [
          { question: "The artifact is smaller. Ship?", answer: "Only if the behaviour fixture still passes. Byte count is not a release gate." },
          { question: "What do I keep?", answer: "Artifact hash, tool settings, and a behaviour fixture that still passes." },
          { question: `Is ${t} the packager?`, answer: "No. It is how you inspect what the packager did before you promote the file." }
        ],
        pitfalls: [
          "Shipping a minify that changed runtime behaviour to save a few bytes.",
          "Losing the settings so a rollback cannot reproduce the artifact."
        ]
      };
    case "document-api-endpoint":
      return {
        heading: `Docs examples the contract tests would accept`,
        thesis: `Endpoint documentation is wrong when its examples would fail the same schema the service uses. The example is the product.`,
        body: `${sentence(t)} is how you keep the example honest. A prose description with a toy body trains every consumer to send the wrong shape.`,
        close: `${sentence(who)} should paste the example into the contract test and see green. If that would fail, the page is not documentation yet.`,
        steps: [
          "Take the schema the service actually uses, not a remembered sketch.",
          `Build the success-body example in ${t} until it validates.`,
          "Include the status and a realistic error example, not only the happy path.",
          "Run the contract test against the docs example.",
          "Publish only what that test accepts."
        ],
        faqs: [
          { question: "Can the example be simplified for readability?", answer: "You may omit optional fields. You may not invent types or status codes the service does not use." },
          { question: "What is the evidence?", answer: "An example that validates against the same schema the service uses." },
          { question: `Why ${t} in a docs workflow?`, answer: "So the example is a real document, not a diagram of one." }
        ],
        pitfalls: [
          "Docs examples that the contract tests would reject.",
          "Happy-path-only samples that hide the error shape consumers need."
        ]
      };
    case "optimize-build-pipeline":
      return {
        heading: `Faster only if the golden file still matches`,
        thesis: `Build optimisation is a before/after duration plus a golden file the faster job still matches. A faster job that no longer fails the invariant is a regression.`,
        body: `${sentence(t)} is how you freeze the golden bytes before you change the job. Timing without a golden is theatre.`,
        close: `${sentence(who)} should be able to show the duration drop and the matching golden. If you only have a faster wall clock, you optimized the wrong thing.`,
        steps: [
          "Freeze a golden file and a duration baseline before changing the job.",
          `Inspect the golden with ${t} so you know what \u201Cmatch\u201D means.`,
          "Make the pipeline change that is supposed to be faster.",
          "Confirm the new job still matches the golden and still fails the negative fixture.",
          "Record before/after duration next to the golden id."
        ],
        faqs: [
          { question: "The job is faster. Done?", answer: "Only if the golden still matches and the negative fixture still fails." },
          { question: "What do I keep?", answer: "Before/after duration plus a golden file the faster job still matches." },
          { question: `Where does ${t} sit?`, answer: "Rehearsal to understand the golden, not a replacement for the job clock." }
        ],
        pitfalls: [
          "A faster job that no longer fails the invariant you cared about.",
          "Changing fixture and job in the same commit so you cannot attribute the speedup."
        ]
      };
    case "resolve-merge-conflict":
      return {
        heading: `Both sides, the result, and a replay`,
        thesis: `A merge is not \u201Ckeep ours\u201D. Both sides, the merge result, and a replay the other author can run are the evidence.`,
        body: `${sentence(t)} makes the two sides comparable. Keeping one side wholesale and calling the conflict resolved is how intent disappears.`,
        close: `${sentence(who)} should be able to hand the replay to the other author. If they cannot run it, you have not resolved the conflict \u2014 you have overwritten it.`,
        steps: [
          "Save ours and theirs before any edit.",
          `Read both sides in ${t} (or the matching viewer) with identical settings.`,
          "Produce a merge that preserves the intent of each contributing change.",
          "Write a replay the other author can run without your laptop state.",
          "Refuse \u201CI kept our version\u201D as a resolution."
        ],
        faqs: [
          { question: "Can I just keep our side?", answer: "No. That discards the other author\u2019s intent. The merge has to name what you kept from each side." },
          { question: "What is the evidence?", answer: "Both sides, the merge result, and a replay the other author can run." },
          { question: `Why ${t}?`, answer: "So the conflict is about meaning, not about two printers disagreeing." }
        ],
        pitfalls: [
          "Keeping one side wholesale and calling the conflict resolved.",
          "Resolving in an editor state nobody else can replay."
        ]
      };
    case "prepare-security-audit":
      return {
        heading: `A control the auditor can replay`,
        thesis: `Audit prep is a control name, a fixture, and a regenerable pass/fail. A green UI with no provenance will not survive review.`,
        body: `${sentence(t)} can produce the regenerable result. A slide screenshot of that UI is not the control.`,
        close: `${sentence(who)} should be able to hand the pack to someone who was not in the session. If they cannot replay it, you gathered theatre, not evidence.`,
        steps: [
          "Name the control you are claiming (not \u201Cwe checked security\u201D).",
          "Choose a fixture the auditor is allowed to see; prefer synthetic data.",
          `Produce a pass/fail with ${t} that a stranger can regenerate.`,
          "Store control name, fixture id, settings, result, and time.",
          "Reject a green screenshot with no provenance."
        ],
        faqs: [
          { question: "Is a screenshot of the green UI enough?", answer: "No. The auditor has to regenerate the pass/fail from the pack." },
          { question: "What do I keep?", answer: "Control name, fixture, and a regenerable pass/fail \u2014 not a slide screenshot." },
          { question: `Can I use production secrets as the fixture?`, answer: "No. Synthetic fixtures are the audit path unless the policy explicitly allows otherwise." }
        ],
        pitfalls: [
          "A green UI with no provenance the auditor can replay.",
          "Using production secrets as the \u201Cevidence\u201D."
        ]
      };
    case "generate-test-fixtures":
      return {
        heading: `A positive, a negative, and the assertion each one is for`,
        thesis: `Fixtures are not one happy-path sample. You need a positive, a negative twin, and the assertion each one is for. A sample that cannot fail the test is not a fixture.`,
        body: `${sentence(t)} is how you keep both twins honest. Pretty-printing only the happy path trains the test to be a no-op.`,
        close: `${sentence(who)} should be able to point at the negative twin and say what must fail. If that sentence does not exist, you generated sample data, not fixtures.`,
        steps: [
          "Write the assertion in one sentence before you craft data.",
          `Build a positive fixture in ${t} that must pass that assertion.`,
          "Build a negative twin that must fail the same assertion.",
          "Name both files after the assertion, not after \u201Csample\u201D.",
          "Refuse a suite that only contains the happy path."
        ],
        faqs: [
          { question: "Do I really need a negative fixture?", answer: "Yes. A check that cannot fail is not a check, and a fixture that cannot fail is not a fixture." },
          { question: "What is the evidence?", answer: "A positive fixture, a negative fixture, and the assertion each one is for." },
          { question: `Why ${t} for test data?`, answer: "So the twins are real documents with the same shape production will send, not comments in a test file." }
        ],
        pitfalls: [
          "One happy-path sample that cannot fail the test.",
          "Naming files \u201Csample.json\u201D with no assertion in the name."
        ]
      };
    default:
      return {
        heading: `The job this page is actually for`,
        thesis: `Finish ${doing} with ${t}, then leave a pack a teammate can replay.`,
        body: `The evidence is input, settings, and output stored together. Treating a pretty-print as a signed decision is the usual miss.`,
        close: `${sentence(who)} should be able to ${k.taskOutcome}.`,
        steps: [
          `Take a production-shaped sample for ${doing}.`,
          `Read it in ${t}.`,
          "Compare against a known-good fixture.",
          "Store input, settings, and output together."
        ],
        faqs: [
          { question: `How do I finish ${doing}?`, answer: `Load a representative sample, run ${t}, and keep the pack.` },
          { question: "What is done?", answer: `When you can ${k.taskOutcome}.` },
          { question: "What is the usual miss?", answer: k.taskFailure }
        ],
        pitfalls: [
          "Treating a pretty-print as a signed decision.",
          "Leaving no pack for the next person."
        ]
      };
  }
}
__name(taskCore, "taskCore");
function jobMarks(k) {
  switch (k.task) {
    case "debug-production-issue":
      return { keep: "the hop", stop: "three stacked edits" };
    case "prepare-api-response":
      return { keep: "the status line", stop: "a schema-invalid 200" };
    case "clean-up-payload":
      return { keep: "the rewrite list", stop: "silent key drops" };
    case "sanitize-user-input":
      return { keep: "the allow-list", stop: "encode-as-sanitize" };
    case "prepare-query-parameters":
      return { keep: "each encoded pair", stop: "whole-URL encoding" };
    case "inspect-encoded-payload":
      return { keep: "the alphabet", stop: "wrong-alphabet mojibake" };
    case "trace-request":
      return { keep: "the hop pair", stop: "one unlabelled capture" };
    case "validate-auth-token":
      return { keep: "verify or fail", stop: "decoded-unverified claims" };
    case "review-config-change":
      return { keep: "the regenerable diff", stop: "a desktop screenshot" };
    case "migrate-legacy-system":
      return { keep: "paired identifiers", stop: "pretty-print agreement" };
    case "prepare-deployment-artifact":
      return { keep: "the artifact hash", stop: "a behaviour-changing minify" };
    case "document-api-endpoint":
      return { keep: "the contract example", stop: "docs tests would reject" };
    case "optimize-build-pipeline":
      return { keep: "the golden file", stop: "a faster broken invariant" };
    case "resolve-merge-conflict":
      return { keep: "the replay", stop: "keep-ours wholesale" };
    case "prepare-security-audit":
      return { keep: "the control name", stop: "an unattributed green UI" };
    case "generate-test-fixtures":
      return { keep: "the negative twin", stop: "a happy-path-only sample" };
    default:
      return { keep: "the evidence pack", stop: "a pretty-print as a decision" };
  }
}
__name(jobMarks, "jobMarks");
function settingNativeClose(k, core) {
  const t = k.toolLabel;
  const who = k.audiencePlural;
  const noun = k.jobNoun;
  const { keep, stop } = jobMarks(k);
  switch (k.context) {
    case "for-time-sensitive-incidents":
      return `On the incident clock, ${who} should be able to name ${keep} before the next severity bump. ${sentence(t)} is a capture aid, not a polishing pass. ${sentence(stop)} while the fire is up wastes the only minutes that matter.`;
    case "for-team-onboarding":
      return `A joiner should leave with ${keep} without a private Slack thread. ${sentence(who)} who already know ${noun} may skip the \u201Cwhy\u201D; the pack still has to teach it. ${sentence(stop)} copied from a veteran\u2019s laptop is how onboarding ships folklore.`;
    case "for-audit-readiness":
      return `Hand ${keep} to someone who was not in the tab. Memory of a green ${t} screen is not evidence. ${sentence(stop)} will not survive a request for provenance.`;
    case "for-cross-region-teams":
      return `Someone in another timezone has to finish ${noun} from writing alone. Spell ${keep} in UTC and locale-safe bytes. ${sentence(stop)} that only makes sense on a huddle call has already failed this setting.`;
    case "for-legacy-system-migrations":
      return `Prove ${keep} means the same thing on both sides. Cosmetic ${t} agreement while nulls drifted is not a migration. ${sentence(stop)} is how those drifts page in production a week later.`;
    case "for-large-enterprise-workflows":
      return `Two squads should reach the same go/no-go from ${keep}. Local nicknames for ${t} settings will not survive the next rotation. ${sentence(stop)} as a heroic one-off fails this setting on purpose.`;
    case "for-api-contract-validation":
      return `Name the field a contract test would reject. ${sentence(keep)} is not \u201Cthe payload looks weird\u201D. ${sentence(t)} is how you put the documented example next to the live body. ${sentence(stop)} trains every consumer to send the wrong shape.`;
    case "for-weekly-ops-routines":
      return `Next week\u2019s run should take the same few minutes and still surface drift on ${keep}. Surprise is the failure mode. ${sentence(stop)} as improvisation means the routine is already rotting.`;
    case "for-compliance-reporting":
      return `Cite the policy next to ${keep}. ${sentence(who)} cannot file a green ${t} crop as a report. ${sentence(stop)} without attribution will be thrown out.`;
    case "for-incident-postmortems":
      return `Assume a stranger replays ${keep} next quarter from records. Tab state in ${t} is gone when the war room dissolves. ${sentence(stop)} cannot be reconstructed from chat scrollback.`;
    case "for-capacity-planning":
      return `Write the sample size beside ${keep}. A tiny ${t} fixture with no volume note cannot argue for more (or less) capacity. ${sentence(stop)} at sample size is not a capacity finding.`;
    case "for-release-management":
      return `The gate wants a binary go/no-go on ${keep}, fast enough to repeat on rollback. ${sentence(who)} do not ship on \u201Clooks probably fine\u201D. ${sentence(stop)} at the gate is a hold.`;
    case "for-vendor-integration":
      return `Isolate their bytes, your parse, and the transport before you name ${keep}. You cannot patch the other side. ${sentence(stop)} without a boundary test is blame, not a finding.`;
    case "for-data-governance":
      return `Write where the bytes sat and who could see ${keep}. A correct ${t} result that minted an unapproved copy still fails. ${sentence(stop)} is often the extra store, not the answer.`;
    case "for-service-mesh-debugging":
      return `Label ${keep} at hop A and hop B until the mutating proxy is named. One ${t} paste with no hop cannot locate the layer. ${sentence(stop)} is how mesh incidents last all afternoon.`;
    case "for-cost-optimization":
      return `Prefer this tab unless you can write why a cluster is mandatory to obtain ${keep}. Unused pipeline minutes are waste. ${sentence(stop)} that you paid a vendor to produce is still ${stop}.`;
    case "for-performance-benchmarking":
      return `Freeze fixture and settings before you change code. Moving both throws the ${noun} series away even if ${t} still \u201Clooks fast\u201D. ${sentence(keep)} without a baseline is a single anecdote. ${sentence(stop)} is changing the sample mid-run.`;
    case "for-disaster-recovery":
      return `Rehearse ${noun} on a cold laptop with no control plane. If ${keep} needs the broken system, the drill is lying. ${sentence(stop)} invented during the outage is not a recovery path.`;
    case "for-production-rollouts":
      return `Run the same fixture on old and new. The artifact is the diff of ${keep}, not either pretty-print. ${sentence(stop)} on only the new version answers a different question than a rollout.`;
    case "for-observability-pipelines":
      return `Keep one record the parser will accept and one it will drop. Dashboards lie when the drop is silent. ${sentence(keep)} is the shape before ingest, not a green UI. ${sentence(stop)} is shipping the happy path only.`;
    default:
      return `${sentence(who)} should leave ${keep} small enough to repeat between meetings. ${sentence(core.close)}`;
  }
}
__name(settingNativeClose, "settingNativeClose");
function jobEvidenceList(k) {
  const { keep, stop } = jobMarks(k);
  return [evidenceByStyle(k, keep, stop), evidenceByContext(k, keep), evidenceByMethod(k, stop)];
}
__name(jobEvidenceList, "jobEvidenceList");
function evidenceByStyle(k, keep, stop) {
  const t = k.toolLabel;
  switch (k.style) {
    case "as-part-of-ci-cd-pipeline":
      return `Golden file: ${keep} next to the job; ${stop} must fail the build.`;
    case "during-code-review":
      return `Thread pack: ${keep} plus ${t} settings; ${stop} is a request-changes.`;
    case "without-installing-cli-tools":
      return `Tab-only file: ${keep} opens without extra tools; a brew formula is already ${stop}.`;
    case "with-safe-local-processing":
      return `On-device note: \u201Cno egress\u201D written beside ${keep}.`;
    case "while-keeping-data-private":
      return `Zero extra copies of ${keep}. Tickets and screenshots count.`;
    case "for-quick-prototyping":
      return `Spike residue: only ${keep} if it moved the hypothesis.`;
    case "with-step-by-step-instructions":
      return `Learner pack: ${keep} produced without Slack lore.`;
    case "with-automated-validation":
      return `Assertion: a script fails on ${stop} and passes on ${keep}.`;
    default:
      return `Ticket pack: ${keep} a teammate can replay from writing.`;
  }
}
__name(evidenceByStyle, "evidenceByStyle");
function evidenceByContext(k, keep) {
  switch (k.context) {
    case "for-time-sensitive-incidents":
      return `Clock: capture ${keep} in minutes, then freeze it.`;
    case "for-team-onboarding":
      return `Curriculum: the reason behind ${keep}, not only the file.`;
    case "for-audit-readiness":
      return `Replay: ${keep} plus timestamp, for someone who was not there.`;
    case "for-cross-region-teams":
      return `Handover-free: ${keep} labelled in UTC, no slang.`;
    case "for-legacy-system-migrations":
      return `Equivalence: ${keep} on both systems, same identifier.`;
    case "for-large-enterprise-workflows":
      return `Shared labels: ${keep} under the name other squads already use.`;
    case "for-api-contract-validation":
      return `Field-level: which key in ${keep} the schema would reject.`;
    case "for-weekly-ops-routines":
      return `Diff vs last week: ${keep} should be boringly comparable.`;
    case "for-compliance-reporting":
      return `Policy id cited next to ${keep}.`;
    case "for-incident-postmortems":
      return `Archive: ${keep} exported before the war room dissolves.`;
    case "for-capacity-planning":
      return `Volume note beside ${keep}: size, concurrency, where the tab stops.`;
    case "for-release-management":
      return `Go/no-go card that names ${keep} and is safe on rollback.`;
    case "for-vendor-integration":
      return `Boundary files: their bytes, your parse, then ${keep}.`;
    case "for-data-governance":
      return `Lineage: where ${keep} sat and who could see it.`;
    case "for-service-mesh-debugging":
      return `Hop labels on ${keep} at A and B.`;
    case "for-cost-optimization":
      return `Costed alternative: tab vs cluster to obtain ${keep}.`;
    case "for-performance-benchmarking":
      return `Frozen baseline: ${keep} before any code change.`;
    case "for-disaster-recovery":
      return `Degraded path: ${keep} on a cold laptop, no control plane.`;
    case "for-production-rollouts":
      return `Old vs new under one fixture; ${keep} is the diff.`;
    case "for-observability-pipelines":
      return `Accept + drop twins for the shape of ${keep}.`;
    default:
      return `Repeatable: ${keep} small enough for the next meeting.`;
  }
}
__name(evidenceByContext, "evidenceByContext");
function evidenceByMethod(k, stop) {
  const who = k.audiencePlural;
  switch (k.style) {
    case "as-part-of-ci-cd-pipeline":
      return `${sentence(who)} grep the job log for ${stop}, not a hallway story.`;
    case "during-code-review":
      return `${sentence(who)} reject the PR if ${stop} is only visible on one laptop.`;
    case "without-installing-cli-tools":
      return `${sentence(who)} treat a sudo prompt as ${stop}, not as progress.`;
    case "with-safe-local-processing":
      return `${sentence(who)} treat an upload dialog as ${stop}.`;
    case "while-keeping-data-private":
      return `${sentence(who)} treat a ticket paste of raw bytes as ${stop}.`;
    case "for-quick-prototyping":
      return `${sentence(who)} throw the tab away if ${stop} is all it produced.`;
    case "with-step-by-step-instructions":
      return `${sentence(who)} say ${stop} out loud so the learner can recognise it.`;
    case "with-automated-validation":
      return `${sentence(who)} keep a fixture that proves ${stop} goes red.`;
    default:
      return `${sentence(who)} write ${stop} into the ticket so it cannot recur unnamed.`;
  }
}
__name(evidenceByMethod, "evidenceByMethod");

// _lib/revenuePlacements.ts
function esc(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
__name(esc, "esc");
var AD_HEADER_SLOT = '<div id="ad-header-slot" style="min-height:90px;margin:10px 0" aria-hidden="true"></div>';
var AD_FOOTER_SLOT = '<div id="ad-footer-slot" style="min-height:50px;position:fixed;bottom:0;left:0;right:0;z-index:40;pointer-events:none" aria-hidden="true"></div>';
var OFFERS = [
  { hop: "/go/vultr", name: "Vultr", credit: "$100 free cloud credit" },
  { hop: "/go/digitalocean", name: "DigitalOcean", credit: "$200 new-account credit" },
  { hop: "/go/scraperapi", name: "ScraperAPI", credit: "free trial credits" }
];
function renderRevenueAsides(input) {
  const tool = esc(input.toolName);
  const job = esc(input.job);
  const audience = esc(input.audience);
  const featured = OFFERS[Math.abs(input.index) % OFFERS.length];
  const b2b = `<aside class="b2b-dataset-card" style="background:#0f172a;color:#fff;border:1px solid #334155;padding:20px;border-radius:8px;margin:30px 0"><span style="background:#38bdf8;color:#0f172a;font-size:10px;font-weight:bold;padding:2px 8px;border-radius:4px">B2B ACCESS</span><p style="margin:10px 0 5px 0;color:#fff;font-size:16px;font-weight:600">Raw JSON dataset and API access</p><p style="color:#94a3b8;font-size:13px;margin-bottom:15px">Download the technical configuration for this ${tool} ${job} workflow (${audience}) as raw JSON. Paid via Payoneer \u2014 one click, no account on this site.</p><a href="/buy-dataset" target="_blank" rel="nofollow" style="background:#22c55e;color:#fff;padding:10px 18px;border-radius:6px;font-weight:bold;text-decoration:none;display:inline-block;font-size:13px">Download dataset ($25) \u2192</a><p style="color:#64748b;font-size:11px;margin:12px 0 0">Own product. Internal hop; destination can change without republishing this page.</p></aside>`;
  const links = OFFERS.map((offer) => {
    const weight = offer.hop === featured.hop ? "font-weight:bold" : "font-weight:600";
    return `<a href="${offer.hop}" target="_blank" rel="nofollow sponsored" style="color:#2563eb;${weight};font-size:13px;text-decoration:underline;margin-right:14px">${esc(offer.name)} \u2014 ${esc(offer.credit)} \u2192</a>`;
  }).join("");
  const native = `<aside class="native-affiliate-box" style="background:#f8fafc;border-left:4px solid #2563eb;padding:15px;margin:20px 0"><strong style="color:#1e293b;font-size:14px">Recommended developer infrastructure</strong><p style="color:#475569;font-size:12px;margin:5px 0 10px 0">To run this ${tool} ${job} check in production, claim startup cloud credit. Featured today: ${esc(featured.name)}.</p>` + links + `<p style="color:#64748b;font-size:11px;margin:10px 0 0">Sponsored. We may earn a commission at no extra cost to you. <code>rel=nofollow sponsored</code>.</p></aside>`;
  return b2b + native;
}
__name(renderRevenueAsides, "renderRevenueAsides");

// _lib/semanticValue.ts
function fnv4(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h >>> 0;
}
__name(fnv4, "fnv");
function hex2(n, width = 4) {
  return (n >>> 0).toString(16).padStart(width, "0").slice(-width);
}
__name(hex2, "hex");
function pick(items, seed, offset = 0) {
  return items[(Math.abs(seed + offset * 17) >>> 0) % items.length];
}
__name(pick, "pick");
var CONTEXT_OS = {
  "for-time-sensitive-incidents": { os: "Alpine 3.19", nodeMajor: 18, py: "3.11" },
  "for-team-onboarding": { os: "Ubuntu 22.04", nodeMajor: 20, py: "3.12" },
  "for-audit-readiness": { os: "RHEL 9.4", nodeMajor: 18, py: "3.11" },
  "for-cross-region-teams": { os: "Debian 12", nodeMajor: 20, py: "3.12" },
  "for-legacy-system-migrations": { os: "Ubuntu 20.04", nodeMajor: 18, py: "3.10" },
  "for-large-enterprise-workflows": { os: "RHEL 8.10", nodeMajor: 18, py: "3.11" },
  "for-api-contract-validation": { os: "Ubuntu 24.04", nodeMajor: 22, py: "3.12" },
  "for-weekly-ops-routines": { os: "Debian 11", nodeMajor: 18, py: "3.11" },
  "for-compliance-reporting": { os: "RHEL 9.3", nodeMajor: 20, py: "3.11" },
  "for-incident-postmortems": { os: "Alpine 3.18", nodeMajor: 18, py: "3.11" },
  "for-capacity-planning": { os: "Ubuntu 22.04", nodeMajor: 20, py: "3.12" },
  "for-release-management": { os: "Debian 12", nodeMajor: 20, py: "3.12" },
  "for-vendor-integration": { os: "Ubuntu 22.04", nodeMajor: 20, py: "3.11" },
  "for-data-governance": { os: "RHEL 9.4", nodeMajor: 18, py: "3.11" },
  "for-service-mesh-debugging": { os: "Alpine 3.19", nodeMajor: 20, py: "3.12" },
  "for-cost-optimization": { os: "Alpine 3.18", nodeMajor: 18, py: "3.11" },
  "for-performance-benchmarking": { os: "Ubuntu 24.04", nodeMajor: 22, py: "3.12" },
  "for-disaster-recovery": { os: "Debian 11", nodeMajor: 18, py: "3.10" },
  "for-production-rollouts": { os: "Ubuntu 22.04", nodeMajor: 20, py: "3.12" },
  "for-observability-pipelines": { os: "Alpine 3.19", nodeMajor: 20, py: "3.12" }
};
var DEFAULT_OS = { os: "Ubuntu 22.04", nodeMajor: 20, py: "3.12" };
var TOOL_FAULTS = {
  "json-formatter": [
    { stem: "JSON-E-PARSE", scene: "unexpected token before a value" },
    { stem: "JSON-E-TRAIL", scene: "trailing comma after the last member" },
    { stem: "JSON-E-DUP", scene: "duplicate object key in one object" },
    { stem: "JSON-E-UTF", scene: "byte sequence that is not UTF-8" },
    { stem: "JSON-E-DEPTH", scene: "nesting deeper than the tab will expand" },
    { stem: "JSON-E-EMPTY", scene: "zero-length document with no value" }
  ],
  "json-to-typescript": [
    { stem: "JTS-E-UNION", scene: "array members that do not share a shape" },
    { stem: "JTS-E-NULL", scene: "null collapsing a required field" },
    { stem: "JTS-E-KEY", scene: "key that is not a valid TypeScript identifier" },
    { stem: "JTS-E-CYCLE", scene: "circular reference the emitter cannot name" },
    { stem: "JTS-E-ANY", scene: "value that only maps to any" },
    { stem: "JTS-E-EMPTY", scene: "empty object with no inferable fields" }
  ],
  "base64-encode-decode": [
    { stem: "B64-E-ALPH", scene: "character outside the Base64 alphabet" },
    { stem: "B64-E-PAD", scene: "padding length that is not 0, 2, or 3" },
    { stem: "B64-E-URL", scene: "URL-safe alphabet decoded as standard" },
    { stem: "B64-E-WS", scene: "whitespace inside a strict decoder" },
    { stem: "B64-E-LEN", scene: "input length not divisible by 4" },
    { stem: "B64-E-BIN", scene: "decoded bytes that are not the expected file" }
  ],
  "url-encode-decode": [
    { stem: "URL-E-PCT", scene: "lone percent without two hex digits" },
    { stem: "URL-E-PLUS", scene: "plus decoded as space in a path" },
    { stem: "URL-E-UTF", scene: "percent sequence that is not UTF-8" },
    { stem: "URL-E-RSV", scene: "reserved character encoded when it must stay raw" },
    { stem: "URL-E-Q", scene: "query decoded with the path rules" },
    { stem: "URL-E-DBL", scene: "already-encoded value encoded a second time" }
  ],
  "html-entity-encode-decode": [
    { stem: "HTM-E-AMP", scene: "ampersand that never closes as an entity" },
    { stem: "HTM-E-NUM", scene: "numeric entity outside the Unicode range" },
    { stem: "HTM-E-NAM", scene: "named entity the parser does not know" },
    { stem: "HTM-E-XSS", scene: "decoded markup that reintroduces a tag" },
    { stem: "HTM-E-Q", scene: "quote left raw inside an attribute" },
    { stem: "HTM-E-DBL", scene: "already-escaped entity escaped again" }
  ],
  "hash-generator": [
    { stem: "HSH-E-ALG", scene: "algorithm name the tab does not implement" },
    { stem: "HSH-E-ENC", scene: "input decoded with the wrong character set" },
    { stem: "HSH-E-HEX", scene: "digest compared as hex against a base64 pin" },
    { stem: "HSH-E-CASE", scene: "hex compared case-sensitively against uppercase" },
    { stem: "HSH-E-WS", scene: "trailing newline hashed on one side only" },
    { stem: "HSH-E-KEY", scene: "HMAC used where a plain digest was pinned" }
  ],
  "uuid-generator": [
    { stem: "UID-E-VER", scene: "version nibble that is not 4" },
    { stem: "UID-E-VAR", scene: "variant bits that are not RFC 4122" },
    { stem: "UID-E-DUP", scene: "collision inside one batch" },
    { stem: "UID-E-FMT", scene: "missing hyphens when the consumer requires them" },
    { stem: "UID-E-CASE", scene: "uppercase UUID compared against a lowercase pin" },
    { stem: "UID-E-NIL", scene: "nil UUID accepted as a real identifier" }
  ],
  "jwt-decoder": [
    { stem: "JWT-E-SEG", scene: "token that does not split into three segments" },
    { stem: "JWT-E-B64", scene: "payload segment that is not URL-safe Base64" },
    { stem: "JWT-E-EXP", scene: "exp claim already in the past" },
    { stem: "JWT-E-AUD", scene: "aud that does not match this consumer" },
    { stem: "JWT-E-ALG", scene: "alg none accepted as a signed token" },
    { stem: "JWT-E-JSON", scene: "payload that is not an object" }
  ],
  "text-case-converter": [
    { stem: "TXT-E-LOC", scene: "locale-sensitive casing on a machine identifier" },
    { stem: "TXT-E-UNI", scene: "code point that has no simple case fold" },
    { stem: "TXT-E-SEP", scene: "separator guessed wrong for snake or kebab" },
    { stem: "TXT-E-ACR", scene: "acronym flattened when it must stay capital" },
    { stem: "TXT-E-WS", scene: "internal whitespace collapsed by accident" },
    { stem: "TXT-E-DIG", scene: "digit run treated as a word boundary" }
  ],
  "diff-checker": [
    { stem: "DIF-E-EOL", scene: "CRLF versus LF treated as a real change" },
    { stem: "DIF-E-WS", scene: "indent-only drift failing a semantic compare" },
    { stem: "DIF-E-ENC", scene: "one side UTF-8 and the other Latin-1" },
    { stem: "DIF-E-ORD", scene: "JSON key order flagged as a content change" },
    { stem: "DIF-E-BIN", scene: "NUL byte aborting a text diff" },
    { stem: "DIF-E-PATH", scene: "absolute paths leaking into the hunk header" }
  ],
  "regex-tester": [
    { stem: "RGX-E-SYN", scene: "unbalanced group in the pattern" },
    { stem: "RGX-E-CAT", scene: "catastrophic backtracking on a long subject" },
    { stem: "RGX-E-FLG", scene: "flag set in the tab but not in production" },
    { stem: "RGX-E-UNI", scene: "code point matched as two UTF-16 units" },
    { stem: "RGX-E-ANC", scene: "anchor that only holds in multiline mode" },
    { stem: "RGX-E-ESC", scene: "literal backslash eaten by the host string" }
  ],
  "sql-formatter": [
    { stem: "SQL-E-DIAL", scene: "dialect identifier the formatter rewrites" },
    { stem: "SQL-E-STR", scene: "string literal closed one quote too early" },
    { stem: "SQL-E-CMT", scene: "comment that hid a trailing clause" },
    { stem: "SQL-E-CASE", scene: "identifier case folded against a quoted name" },
    { stem: "SQL-E-BIND", scene: "bind placeholder rewritten as a literal" },
    { stem: "SQL-E-CTE", scene: "CTE comma dropped during indent" }
  ],
  "css-minifier": [
    { stem: "CSS-E-CALC", scene: "calc() whitespace removed and the expression broke" },
    { stem: "CSS-E-URL", scene: "url() quotes stripped around a data URI" },
    { stem: "CSS-E-HACK", scene: "browser hack the minifier treated as invalid" },
    { stem: "CSS-E-VAR", scene: "custom property value collapsed" },
    { stem: "CSS-E-IMP", scene: "!important dropped from a one-line rule" },
    { stem: "CSS-E-GRID", scene: "grid template line names merged" }
  ],
  "markdown-preview": [
    { stem: "MD-E-HTML", scene: "raw HTML that the preview sanitizer strips" },
    { stem: "MD-E-FENCE", scene: "unclosed fenced block swallowing the rest" },
    { stem: "MD-E-LINK", scene: "reference link with no matching definition" },
    { stem: "MD-E-XSS", scene: "javascript: URL surviving the sanitizer" },
    { stem: "MD-E-TASK", scene: "task-list box rendered as a bullet" },
    { stem: "MD-E-TBL", scene: "table row with the wrong cell count" }
  ],
  "cron-helper": [
    { stem: "CRN-E-FLD", scene: "field count that is not 5" },
    { stem: "CRN-E-DOW", scene: "day-of-week and day-of-month both restricted" },
    { stem: "CRN-E-TZ", scene: "schedule read in local time instead of UTC" },
    { stem: "CRN-E-RNG", scene: "range that wraps past the field maximum" },
    { stem: "CRN-E-STEP", scene: "step that does not divide the range" },
    { stem: "CRN-E-LST", scene: "list item the parser treats as a name" }
  ]
};
var FALLBACK_FAULTS = [
  { stem: "GEN-E-IN", scene: "input the tool cannot parse" },
  { stem: "GEN-E-OUT", scene: "output that does not match the pinned fixture" },
  { stem: "GEN-E-ENC", scene: "character set mismatch on the boundary" },
  { stem: "GEN-E-EOF", scene: "truncated payload" },
  { stem: "GEN-E-PERM", scene: "operation blocked by the method constraint" },
  { stem: "GEN-E-DRIFT", scene: "replay that no longer matches last week" }
];
function toolCommand(tool, fixture) {
  switch (tool) {
    case "json-formatter":
      return `python3 -c 'import json,sys; json.dump(json.load(sys.stdin), sys.stdout, indent=2)' < ${fixture}.json`;
    case "json-to-typescript":
      return `npx --yes quicktype --src ${fixture}.json --lang ts --just-types`;
    case "base64-encode-decode":
      return `base64 < ${fixture}.bin | tr -d '\\n'`;
    case "url-encode-decode":
      return `python3 -c 'import urllib.parse,sys; print(urllib.parse.quote(sys.stdin.read(), safe=""))' < ${fixture}.txt`;
    case "html-entity-encode-decode":
      return `python3 -c 'import html,sys; print(html.escape(sys.stdin.read(), quote=True))' < ${fixture}.html`;
    case "hash-generator":
      return `sha256sum ${fixture}.bin`;
    case "uuid-generator":
      return `python3 -c 'import uuid; print(uuid.uuid4())'`;
    case "jwt-decoder":
      return `python3 -c 'import base64,sys,json; p=sys.argv[1].split(".")[1]+"=="; print(json.dumps(json.loads(base64.urlsafe_b64decode(p)), indent=2))' "$TOKEN"`;
    case "text-case-converter":
      return `python3 -c 'import sys; print(sys.stdin.read().strip().lower())' < ${fixture}.txt`;
    case "diff-checker":
      return `diff -u ${fixture}-a.txt ${fixture}-b.txt`;
    case "regex-tester":
      return `python3 -c 'import re,sys; print(bool(re.search(sys.argv[1], sys.stdin.read(), re.M)))' "$PATTERN" < ${fixture}.txt`;
    case "sql-formatter":
      return `npx --yes sql-formatter ${fixture}.sql`;
    case "css-minifier":
      return `npx --yes clean-css-cli -o ${fixture}.min.css ${fixture}.css`;
    case "markdown-preview":
      return `python3 -c 'import markdown,sys; print(markdown.markdown(sys.stdin.read()))' < ${fixture}.md`;
    case "cron-helper":
      return `python3 -c 'from croniter import croniter; from datetime import datetime; print(croniter(sys.argv[1], datetime.utcnow()).get_next(datetime))' "0 3 * * *"`;
    default:
      return `cat ${fixture}.txt`;
  }
}
__name(toolCommand, "toolCommand");
function osFor(k) {
  const base = CONTEXT_OS[k.context] ?? DEFAULT_OS;
  const salt = fnv4(`${k.slug}:${k.style}`) % 9;
  const nodeMinor = 10 + salt;
  const node = `${base.nodeMajor}.${nodeMinor}`;
  const image = k.style === "as-part-of-ci-cd-pipeline" || k.style === "with-automated-validation" ? `python:${base.py}-slim-bookworm` : `python:${base.py}-alpine`;
  return { os: base.os, node, py: base.py, image };
}
__name(osFor, "osFor");
function fixtureId(plan) {
  return `fx-${hex2(plan.seed ^ 2246822507, 8)}`;
}
__name(fixtureId, "fixtureId");
function buildCompatMatrix(k, plan) {
  const seed = plan.seed ^ 2246822507;
  const fixture = fixtureId(plan);
  const env = osFor(k);
  const faults = TOOL_FAULTS[k.tool] ?? FALLBACK_FAULTS;
  const errors = [0, 1, 2].map((i) => {
    const fault = pick(faults, seed, i + 3);
    const code = `${fault.stem}-${hex2(seed + i * 40503, 4)}`;
    return {
      code,
      fires: `${comboLine(k, 200 + i)} Code ${code}.`,
      fix: `${comboLine(k, 210 + i)} Rerun ${fixture}.`
    };
  });
  const pins = [
    {
      runtime: `${k.styleTiny} ${k.contextTiny}`,
      pin: `${env.os} \xB7 ${k.contextTiny} \xB7 ${k.styleTiny} \xB7 build ${hex2(seed, 4)} \xB7 ${fixture}`
    },
    {
      runtime: `Node ${env.node}`,
      pin: `v${env.node}+ \xB7 ${env.os} \xB7 ${k.styleTiny} \xB7 ${k.contextTiny} \xB7 ${fixture}`
    },
    {
      runtime: `Python ${env.py}`,
      pin: `${env.py} \xB7 ${env.image} \xB7 ${k.styleTiny} \xB7 ${k.contextTiny} \xB7 ${fixture}`
    }
  ];
  return { pins, errors };
}
__name(buildCompatMatrix, "buildCompatMatrix");
function buildBranchTree(k, plan) {
  const fixture = fixtureId(plan);
  const env = osFor(k);
  const seed = plan.seed + 3266489909 >>> 0;
  const faults = TOOL_FAULTS[k.tool] ?? FALLBACK_FAULTS;
  const code = `${pick(faults, seed, 1).stem}-${hex2(seed, 4)}`;
  return [
    {
      ifText: comboClause(k, 230),
      thenText: comboLine(k, 231)
    },
    {
      ifText: comboClause(k, 232),
      thenText: comboLine(k, 233)
    },
    {
      ifText: comboClause(k, 234),
      thenText: comboLine(k, 235)
    },
    {
      ifText: comboClause(k, 236),
      thenText: `${comboLine(k, 237)} ${code} on ${env.os}.`
    }
  ];
}
__name(buildBranchTree, "buildBranchTree");
function matrixSplit(k) {
  return comboLine(k, 240);
}
__name(matrixSplit, "matrixSplit");
function buildExecutablePack(k, plan) {
  const fixture = fixtureId(plan);
  const env = osFor(k);
  const cmd = toolCommand(k.tool, fixture);
  const owner = fixture;
  const noBinary = k.style === "without-installing-cli-tools" || k.style === "with-safe-local-processing";
  const bash = {
    label: `Bash ${fixture}`,
    language: "bash",
    code: [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      `# owner=${owner}`,
      `FIXTURE=${fixture}`,
      `OS_PIN="${env.os}"`,
      noBinary ? `# Constraint ${k.styleTiny}: do not execute the next line. Stay in the ${k.toolLabel} tab.` : `# ${k.contextTiny} replay on ${env.os}`,
      noBinary ? `# ${cmd}` : cmd,
      `echo "replay ${fixture} for ${k.jobTiny} done"`
    ].join("\n"),
    caption: comboLine(k, 250)
  };
  const dockerfile = {
    label: `Docker ${fixture}`,
    language: "dockerfile",
    code: [
      `FROM ${env.image}`,
      "WORKDIR /replay",
      `# owner=${owner}`,
      `ENV DEVSOLVE_FIXTURE=${fixture}`,
      `ENV DEVSOLVE_OS=${env.os.replace(/ /g, "_")}`,
      `COPY ${fixture}.json /replay/in.json`,
      `CMD ["sh", "-c", ${JSON.stringify(cmd)}]`
    ].join("\n"),
    caption: comboLine(k, 251)
  };
  const compose = {
    label: `Compose ${fixture}`,
    language: "yaml",
    code: [
      `# owner=${owner}`,
      "services:",
      `  replay-${k.toolTiny}:`,
      `    image: ${env.image}`,
      "    working_dir: /replay",
      "    environment:",
      `      DEVSOLVE_FIXTURE: ${fixture}`,
      `      DEVSOLVE_TASK: ${k.taskTiny}`,
      `      DEVSOLVE_SETTING: ${k.contextTiny}`,
      "    volumes:",
      `      - ./${fixture}.json:/replay/in.json:ro`,
      `    command: ["sh", "-c", ${JSON.stringify(cmd)}]`
    ].join("\n"),
    caption: comboLine(k, 252)
  };
  return [bash, dockerfile, compose];
}
__name(buildExecutablePack, "buildExecutablePack");

// _lib/programmaticPage.ts
var CONTENT_UPDATED_AT = "2026-08-26T18:30:00.000Z";
var CONTENT_VERSION = CONTENT_UPDATED_AT.slice(0, 10).replace(/-/g, "") + "n";
var RAMP_SITEMAP_LIMITS = [5e5, 2e6, 5e6, CORPUS_SIZE, CORPUS_SIZE, CORPUS_SIZE];
var SITEMAP_PUBLIC_LIMIT = RAMP_SITEMAP_LIMITS[EMBEDDED_RAMP_LEVEL];
var SITEMAP_PUBLIC_CHUNKS = Math.ceil(SITEMAP_PUBLIC_LIMIT / URLS_PER_SITEMAP);
if (SITEMAP_PUBLIC_LIMIT !== CORPUS_SIZE) {
  throw new Error(`Sitemap must advertise the full corpus (${CORPUS_SIZE.toLocaleString("en-US")} URLs). Received SITEMAP_PUBLIC_LIMIT=${SITEMAP_PUBLIC_LIMIT.toLocaleString("en-US")}.`);
}
var AUDIENCES_BY_LENGTH = [...AUDIENCES].sort((a, b) => b.length - a.length);
var TASKS_BY_LENGTH = [...TASKS].sort((a, b) => b.length - a.length);
function parseSlugCoordinates(slug) {
  const match2 = slug.match(/^(.+)-(\d+)$/);
  if (!match2) return void 0;
  const [, stem, digits] = match2;
  const ordinal = Number(digits);
  if (!Number.isSafeInteger(ordinal) || ordinal < 0) return void 0;
  const cluster = CLUSTERS.find(([key]) => stem.startsWith(`${key}-`));
  if (!cluster) return void 0;
  const [clusterKey, tools, intents] = cluster;
  let cursor = stem.slice(clusterKey.length + 1);
  const intent = [...intents].sort((a, b) => b.length - a.length).find((candidate) => cursor.startsWith(`${candidate}-`));
  if (!intent) return void 0;
  cursor = cursor.slice(intent.length + 1);
  const audience = AUDIENCES_BY_LENGTH.find((candidate) => cursor.startsWith(`${candidate}-`));
  if (!audience) return void 0;
  cursor = cursor.slice(audience.length + 1);
  const task = TASKS_BY_LENGTH.find((candidate) => cursor.startsWith(`${candidate}-`));
  if (!task) return void 0;
  cursor = cursor.slice(task.length + 1);
  const tool = tools.find((candidate) => candidate === cursor);
  if (!tool) return void 0;
  const pairIndex = PAIRS.findIndex(([c, t, i]) => c === clusterKey && t === tool && i === intent);
  if (pairIndex < 0) return void 0;
  return {
    pairIndex,
    audienceIndex: AUDIENCES.indexOf(audience),
    taskIndex: TASKS.indexOf(task),
    ordinal
  };
}
__name(parseSlugCoordinates, "parseSlugCoordinates");
function resolveSlugRequest(slug) {
  const canonical2 = resolvePageForSlug(slug);
  if (canonical2) return { kind: "canonical", page: canonical2 };
  const coordinates = parseSlugCoordinates(slug);
  if (!coordinates) return { kind: "notFound" };
  const target = pageForIndex(indexForCombination(
    coordinates.pairIndex,
    coordinates.audienceIndex,
    coordinates.taskIndex,
    coordinates.ordinal % MODIFIER_COUNT
  ));
  if (!target || target.slug === slug) return { kind: "notFound" };
  return { kind: "redirect", slug: target.slug };
}
__name(resolveSlugRequest, "resolveSlugRequest");
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}
__name(escapeHtml, "escapeHtml");
function label(value) {
  return prose(value);
}
__name(label, "label");
function title(value) {
  return titleCase(value);
}
__name(title, "title");
function hashString(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}
__name(hashString, "hashString");
var TOOL_NAMES2 = {
  "json-formatter": "JSON Formatter",
  "json-to-typescript": "JSON to TypeScript",
  "base64-encode-decode": "Base64 Encoder / Decoder",
  "url-encode-decode": "URL Encoder / Decoder",
  "html-entity-encode-decode": "HTML Entity Encoder / Decoder",
  "hash-generator": "Hash Generator",
  "uuid-generator": "UUID Generator",
  "jwt-decoder": "JWT Decoder",
  "text-case-converter": "Text Case Converter",
  "diff-checker": "Diff Checker",
  "regex-tester": "Regex Tester",
  "sql-formatter": "SQL Formatter",
  "css-minifier": "CSS Minifier",
  "markdown-preview": "Markdown Preview",
  "cron-helper": "Cron Helper"
};
function toolName(slug) {
  return TOOL_NAMES2[slug] ?? title(slug);
}
__name(toolName, "toolName");
var AUDIENCE_CONTEXT = {
  "backend-engineer": { focus: "server-side reliability and performance", concern: "data consistency across services", workflow: "integrated into your server-side development pipeline" },
  "frontend-developer": { focus: "UI responsiveness and user experience", concern: "rendering performance and data binding", workflow: "alongside your component development workflow" },
  "fullstack-developer": { focus: "end-to-end application correctness", concern: "consistency between client and server layers", workflow: "bridging both frontend and backend codebases" },
  "api-consumer": { focus: "reliable API integration and data handling", concern: "response format stability and error handling", workflow: "embedded in your API integration testing cycle" },
  "integration-engineer": { focus: "system interoperability and data mapping", concern: "format compatibility between disparate systems", workflow: "as part of your cross-system integration pipeline" },
  "security-conscious-developer": { focus: "secure data handling and token management", concern: "exposure of sensitive credentials or tokens", workflow: "within a security-first development methodology" },
  "ops-engineer": { focus: "operational stability and monitoring", concern: "configuration drift and deployment consistency", workflow: "supporting your infrastructure operations workflow" },
  "devops-engineer": { focus: "continuous delivery and infrastructure automation", concern: "build artifact integrity and pipeline reliability", workflow: "integrated into your CI/CD pipeline and automation scripts" },
  "technical-writer": { focus: "documentation accuracy and clarity", concern: "keeping examples consistent with the actual codebase", workflow: "supporting your documentation authoring process" },
  "data-engineer": { focus: "data pipeline correctness and throughput", concern: "schema evolution and data quality over time", workflow: "as part of your ETL and data processing pipeline" },
  "mobile-developer": { focus: "efficient data transfer and offline support", concern: "payload size and encoding compatibility across platforms", workflow: "optimized for mobile-first development practices" },
  "qa-engineer": { focus: "test coverage and regression detection", concern: "subtle data differences that indicate bugs", workflow: "integrated into your testing and quality assurance process" },
  "site-reliability-engineer": { focus: "system uptime and incident response", concern: "rapid root cause identification during outages", workflow: "as part of your incident response and observability toolkit" },
  "database-administrator": { focus: "query performance and data integrity", concern: "schema changes affecting existing queries or indexes", workflow: "within your database management and maintenance routine" },
  "cloud-architect": { focus: "scalable system design and resource optimization", concern: "cross-service data format consistency at scale", workflow: "informing your cloud infrastructure design decisions" },
  "performance-engineer": { focus: "latency reduction and throughput optimization", concern: "identifying processing bottlenecks and resource consumption patterns", workflow: "integrated into your performance profiling and benchmarking pipeline" },
  "platform-engineer": { focus: "developer experience and infrastructure abstraction", concern: "toolchain consistency and platform reliability across teams", workflow: "as part of your internal developer platform and self-service tooling" },
  "solution-architect": { focus: "end-to-end system design and technology selection", concern: "interoperability between chosen components and long-term maintainability", workflow: "supporting your architecture decision records and proof-of-concept evaluations" },
  "tech-lead": { focus: "team productivity and technical decision quality", concern: "code quality standards and knowledge sharing across the team", workflow: "embedded in your team review process and technical mentoring sessions" },
  "release-engineer": { focus: "build reproducibility and release artifact integrity", concern: "deployment consistency and rollback safety across environments", workflow: "integrated into your release pipeline and artifact verification process" }
};
var CLUSTER_DOMAIN = {
  json: { field: "JSON data handling", importance: "Structured JSON underpins modern API communication and configuration management", bestPractice: "Validate JSON before processing it programmatically to catch structural issues early" },
  encoding: { field: "encoding and decoding workflows", importance: "Correct encoding prevents data corruption and security vulnerabilities across system boundaries", bestPractice: "Test encoding roundtrips to ensure no information is lost during conversion" },
  security: { field: "security token and hash management", importance: "Careful token handling is critical for authentication, authorization, and data integrity", bestPractice: "Never expose tokens or secrets in client-side code or version control" },
  text: { field: "text processing and pattern matching", importance: "Accurate text manipulation underpins search, validation, and data normalization tasks", bestPractice: "Test your patterns and transformations on realistic sample data before touching production datasets" },
  formatting: { field: "code and query formatting", importance: "Consistent formatting improves readability, review efficiency, and long-term maintainability", bestPractice: "Adopt a team-wide formatting standard and automate enforcement through linters and pre-commit hooks" },
  api: { field: "API design and integration", importance: "Well-structured APIs reduce integration friction and improve developer experience", bestPractice: "Version your API schemas and validate both requests and responses against documented contracts" },
  data: { field: "data transformation and modeling", importance: "Reliable data pipelines require consistent schemas and validated transformations", bestPractice: "Generate and maintain type definitions from real data samples to catch schema drift early" },
  debugging: { field: "debugging and troubleshooting", importance: "Systematic debugging reduces mean time to resolution and prevents recurring incidents", bestPractice: "Compare known-good output against current output to isolate the point of failure quickly" },
  automation: { field: "task automation and scheduling", importance: "Automation eliminates repetitive manual work and reduces human error in operations", bestPractice: "Validate cron expressions and extraction patterns in isolation before deploying them to production schedulers" },
  web: { field: "web security and optimization", importance: "Secure, optimized web content protects users and improves core performance metrics", bestPractice: "Sanitize all user-supplied content and test minified assets for correctness before deployment" }
};
var TASK_CONTEXT = {
  "debug-production-issue": { scenario: "diagnosing a live production problem", urgency: "time-sensitive, because users may be affected", outcome: "identify the root cause and apply a targeted fix", evidence: "one captured payload with a timestamp, a severity, and the hop that produced it", failure: "changing three things at once so you cannot say which edit stopped the incident" },
  "prepare-api-response": { scenario: "constructing or validating an API response", urgency: "important for downstream consumer reliability", outcome: "produce a well-formed response that matches the documented schema", evidence: "status, content-type, and a body that validates against the published schema", failure: "returning 200 with a body the documented schema would reject" },
  "clean-up-payload": { scenario: "normalizing messy or inconsistent data", urgency: "a way to prevent cascading errors in downstream processing", outcome: "deliver a clean, predictable data structure for further use", evidence: "before/after bytes plus the list of fields you rewrote", failure: "silently dropping keys that a downstream consumer still needs" },
  "sanitize-user-input": { scenario: "making user-provided data safe for processing", urgency: "critical for preventing injection attacks and data corruption", outcome: "ensure all input meets expected format and safety constraints", evidence: "the original string, the sanitizer settings, and the accepted form", failure: "calling encode \u201Csanitization\u201D and inserting the result as HTML" },
  "prepare-query-parameters": { scenario: "building properly encoded query strings", urgency: "required for correct API communication", outcome: "produce query parameters that survive URL parsing without data loss", evidence: "each name/value pair encoded with the rule that part of the URI requires", failure: "encoding a whole URL with encodeURIComponent and destroying the path" },
  "inspect-encoded-payload": { scenario: "examining encoded or obfuscated data", urgency: "necessary for understanding data flow between systems", outcome: "decode the payload and verify its structure and content", evidence: "alphabet, padding rule, and the decoded bytes next to the encoded spelling", failure: "decoding with the wrong alphabet and treating mojibake as the source bug" },
  "trace-request": { scenario: "following a request through multiple system layers", urgency: "essential for diagnosing integration issues", outcome: "map the complete request lifecycle and locate where failures occur", evidence: "a hop list with the payload shape at each boundary", failure: "a single capture that cannot tell you which layer mutated the bytes" },
  "validate-auth-token": { scenario: "checking authentication token structure and claims", urgency: "important for confirming access control works correctly", outcome: "confirm the token carries the expected claims and has not expired", evidence: "header, claims, and a verify/fail result \u2014 never a production token in a ticket", failure: "trusting decoded claims without a signature check" },
  "review-config-change": { scenario: "verifying a configuration modification before deployment", urgency: "a safeguard that keeps misconfigurations out of production", outcome: "confirm the change is correct, complete, and backward-compatible", evidence: "old file, new file, and a diff a reviewer can regenerate", failure: "approving a screenshot of a local editor with no settings beside it" },
  "migrate-legacy-system": { scenario: "moving data or logic from an older system", urgency: "a change that demands careful validation to prevent data loss", outcome: "transfer data while preserving integrity and format compatibility", evidence: "paired fixtures from the old system and the new one, same identifiers", failure: "calling pretty-print agreement a migration proof" },
  "prepare-deployment-artifact": { scenario: "packaging assets for a release deployment", urgency: "directly tied to deployment reliability and performance", outcome: "produce optimized, validated artifacts ready for production", evidence: "artifact hash, tool settings, and a behaviour fixture that still passes", failure: "shipping a minify that changed runtime behaviour to save a few bytes" },
  "document-api-endpoint": { scenario: "creating or updating endpoint documentation", urgency: "what keeps external and internal consumers aligned with the current API", outcome: "produce accurate documentation with working examples and clear parameters", evidence: "an example that validates against the same schema the service uses", failure: "docs examples that the contract tests would reject" },
  "optimize-build-pipeline": { scenario: "improving build speed and artifact quality in CI/CD", urgency: "directly tied to developer iteration speed and deployment frequency", outcome: "reduce build times while preserving output correctness and reproducibility", evidence: "before/after duration plus a golden file the faster job still matches", failure: "a faster job that no longer fails the invariant you cared about" },
  "resolve-merge-conflict": { scenario: "reconciling divergent code or configuration changes", urgency: "a blocker that delays feature delivery until resolved correctly", outcome: "produce a clean merge that preserves the intent of every contributing change", evidence: "both sides, the merge result, and a replay the other author can run", failure: "keeping one side wholesale and calling the conflict resolved" },
  "prepare-security-audit": { scenario: "gathering evidence and validating controls for a security review", urgency: "required for compliance deadlines and organizational trust", outcome: "compile a verifiable set of security controls and configuration evidence", evidence: "control name, fixture, and a regenerable pass/fail \u2014 not a slide screenshot", failure: "a green UI with no provenance the auditor can replay" },
  "generate-test-fixtures": { scenario: "creating realistic sample data for automated tests", urgency: "foundational for test coverage and regression detection", outcome: "produce representative test data covering normal, edge, and adversarial cases", evidence: "a positive fixture, a negative fixture, and the assertion each one is for", failure: "one happy-path sample that cannot fail the test" }
};
var DEFAULT_AUDIENCE = { focus: "engineering quality", concern: "data correctness", workflow: "within your development process" };
var DEFAULT_TASK = { scenario: "completing a development task", urgency: "important for project quality", outcome: "achieve the desired result efficiently", evidence: "input, settings, and output stored together", failure: "treating a pretty-print as a signed decision" };
var STYLE_VOCAB = {
  "without-installing-cli-tools": {
    micro: "no CLI",
    tiny: "no CLI",
    phrase: "without installing CLI tools",
    practice: "Nothing has to be installed, so the workflow is available on a locked-down laptop, a borrowed machine, or a fresh container where you have no package manager rights.",
    bodyBlock: "Operating without installing CLI tools changes the entire trust model: there is no binary to pin, no PATH conflict, no sudo prompt, and no leftover package that a later audit has to justify. The browser tab is the only runtime, which means the same person can finish the check on a Chromebook, a kiosk image, or a contractor laptop that forbids Homebrew. That constraint is why the primary path here is never a shell one-liner: the moment a CLI is required, you need a different guide."
  },
  "directly-in-your-browser": {
    micro: "in-browser",
    tiny: "browser",
    phrase: "directly in your browser",
    practice: "The whole operation happens in a browser tab, which keeps the feedback loop to a few seconds and means a teammate can reproduce it from a shared link rather than a setup guide.",
    bodyBlock: "Running the work directly in your browser collapses the feedback loop into a single tab: paste, run, read, decide. There is no editor plugin matrix, no remote desktop hop, and no waiting for a job queue. The trade-off is deliberate: this route optimises for interactive verification rather than batch throughput, so the acceptance criteria assume a person is watching the first trustworthy sample before anything is automated elsewhere."
  },
  "with-step-by-step-instructions": {
    micro: "stepwise",
    tiny: "step",
    phrase: "with step-by-step instructions",
    practice: "Each stage is written out explicitly, so the procedure can be handed to someone who has never done it before and still produce the same result.",
    bodyBlock: "A stepwise instruction style exists for hand-offs: every stage names the input it needs, the action to take, and the signal that means \u201Cmove on\u201D. Readers are not expected to invent missing steps from tribal knowledge. If you already know the flow by heart and only need a one-line reminder, a shorter guide will serve you better; this is the teachable, checklist-grade path."
  },
  "with-safe-local-processing": {
    micro: "local-only",
    tiny: "local",
    phrase: "with safe local processing",
    practice: "Data never leaves the device, which is what makes the procedure usable on payloads you are not allowed to paste into a hosted service.",
    bodyBlock: "Safe local processing is a hard boundary, not a marketing line: the payload stays on the device for the entire transformation. That removes egress reviews, temporary S3 drops, and \u201Cjust this once\u201D uploads that later become permanent exceptions. Choose this route when the data classification forbids third-party processors, and a managed pipeline when one is already approved and you only need bulk speed."
  },
  "while-keeping-data-private": {
    micro: "private",
    tiny: "private",
    phrase: "while keeping data private",
    practice: "Privacy is treated as a requirement rather than a preference: no upload, no account, no retention, and therefore no new data-processing agreement to negotiate.",
    bodyBlock: "Keeping data private reframes success: the correct result is one that never created a copy outside your control. No account gate, no retention bucket, no \u201Cdebug upload\u201D. The evidence pack is therefore local-first by design, and a workflow that requires a hosted paste box is a different procedure even when the tool name looks similar."
  },
  "for-quick-prototyping": {
    micro: "prototyping",
    tiny: "draft",
    phrase: "for quick prototyping",
    practice: "The goal is a fast, disposable answer \u2014 enough confidence to choose a direction, with the understanding that the production implementation gets its own tests.",
    bodyBlock: "Quick prototyping accepts disposable answers: you want direction in minutes, not a hardened pipeline. The sample can be smaller, the assertions lighter, and the follow-up is \u201Cencode the winner in tests\u201D, not \u201Cship from this tab\u201D. If you need release-gate certainty, stop here: that job has a stricter acceptance bar than a spike."
  },
  "during-code-review": {
    micro: "in code review",
    tiny: "review",
    phrase: "during code review",
    practice: "The output is meant to be pasted into a review thread, so it has to be small, self-explanatory, and reproducible by the reviewer without extra context.",
    bodyBlock: "Code-review mode optimises for a pasteable artifact: short enough for a PR comment, complete enough that a reviewer can regenerate it without DMing you. Settings and sample must travel with the screenshot or snippet. Long-running batch proofs and overnight jobs are out of scope here, even when they use the same underlying tool."
  },
  "as-part-of-ci-cd-pipeline": {
    micro: "in CI/CD",
    tiny: "CI/CD",
    phrase: "as part of a CI/CD pipeline",
    practice: "The manual pass is the specification for an automated one: once the expected output is agreed, the same check runs on every commit and fails the build when it drifts.",
    bodyBlock: "CI/CD framing means the manual browser pass is a specification rehearsal for an automated gate. Freeze the fixture, name the assertion, then port the check into the pipeline so drift fails the build. This framing is wrong for one-off incident pastes that will never become a job; an incident runbook is the better fit."
  },
  "with-automated-validation": {
    micro: "auto-validated",
    tiny: "checked",
    phrase: "with automated validation",
    practice: "A machine-checkable assertion is attached to the result, so a later change that quietly breaks the invariant is caught by the check rather than by a user.",
    bodyBlock: "Automated validation attaches a machine-checkable invariant to the human-readable result. The page expects you to leave behind something a script can re-assert later \u2014 golden output, schema hash, or roundtrip equality \u2014 not only a subjective \u201Clooks fine\u201D. Pure exploratory clicking with no assertion attached is prototyping, which is a different job."
  }
};
var CONTEXT_VOCAB = {
  "for-time-sensitive-incidents": { micro: "incidents", tiny: "incident", phrase: "time-sensitive incidents", situation: "while an incident is open", demand: "During an incident the constraint is minutes, not elegance: the procedure has to give a trustworthy answer on the first attempt and leave a trace that survives into the postmortem.", bodyBlock: "Incident time budgets punish hesitation. This context wants the first trustworthy sample in minutes, with a trail that still makes sense in the postmortem hours later. Polished enterprise ceremony is deferred; speed to evidence is what every step here optimises for." },
  "for-team-onboarding": { micro: "onboarding", tiny: "joiners", phrase: "team onboarding", situation: "during team onboarding", demand: "For onboarding the procedure doubles as teaching material, so every step names the reason behind it instead of assuming shared context a new joiner does not have yet.", bodyBlock: "Onboarding context turns the guide into curriculum. Terms are defined, reasons are spoken aloud, and shortcuts that veterans take silently are written down. A new hire should finish with the same evidence pack a senior would, without private Slack lore." },
  "for-audit-readiness": { micro: "audits", tiny: "audits", phrase: "audit readiness", situation: "ahead of an audit", demand: "Audit readiness means the result must be evidence: recorded inputs, recorded settings, and an output an auditor can regenerate without your help.", bodyBlock: "Audit readiness demands regenerable evidence: inputs, settings, outputs, and timestamps an external reviewer can replay. Memory-based \u201Cwe checked it\u201D fails this context. Every recommendation here prefers artifacts over anecdotes." },
  "for-cross-region-teams": { micro: "global teams", tiny: "global", phrase: "cross-region teams", situation: "across regions", demand: "Across regions the workflow runs without a live handover, so it has to be unambiguous in writing and give identical output regardless of locale or timezone.", bodyBlock: "Cross-region collaboration removes live handovers. Instructions must be timezone-agnostic, locale-safe, and identical in output whether run in Bengaluru or Berlin. Ambiguous relative times and slang are treated as defects." },
  "for-legacy-system-migrations": { micro: "legacy moves", tiny: "legacy", phrase: "legacy system migrations", situation: "in a legacy migration", demand: "Migrations mix old and new formats in the same pipeline, so the check has to prove the two representations mean the same thing rather than merely look similar.", bodyBlock: "Legacy migrations mix formats that only look alike. This context insists on semantic equivalence proofs \u2014 field meaning, null handling, encoding \u2014 not cosmetic pretty-print matches. If both sides are already modern and identical, a simpler comparison is enough." },
  "for-large-enterprise-workflows": { micro: "enterprise", tiny: "scale", phrase: "large enterprise workflows", situation: "in enterprise workflows", demand: "At enterprise scale the same procedure is executed by many teams, so it has to be standardised enough that two engineers reach the same conclusion independently.", bodyBlock: "Enterprise scale means many teams will execute the same steps. Standardisation beats heroics: shared fixtures, shared acceptance language, shared failure labels. Local improvisation that cannot be taught to the next squad fails this context." },
  "for-api-contract-validation": { micro: "API contracts", tiny: "API spec", phrase: "API contract validation", situation: "in API contract validation", demand: "Contract validation compares reality against the documented schema, so the output has to be precise about which field, type, or encoding actually diverged.", bodyBlock: "API contract validation is forensic: name the field, type, and encoding that diverged from the documented schema. Vague \u201Cpayload weird\u201D notes are insufficient. Precise diffs are worth more here than narrative summaries." },
  "for-weekly-ops-routines": { micro: "weekly ops", tiny: "weekly", phrase: "weekly ops routines", situation: "in a weekly ops routine", demand: "A weekly routine is judged on repeatability: it should take the same few minutes every time and surface drift early rather than accumulate surprises.", bodyBlock: "Weekly ops routines prize boring repeatability. The same minutes, the same fixtures, the same drift signals. Surprise is a failure mode. Optimise for muscle memory and early detection, not for novelty." },
  "for-compliance-reporting": { micro: "compliance", tiny: "policy", phrase: "compliance reporting", situation: "for compliance reporting", demand: "Compliance reporting needs a defensible paper trail \u2014 what was checked, when, with which inputs \u2014 not just a green result someone remembers seeing.", bodyBlock: "Compliance reporting needs a defensible paper trail: what was checked, when, with which inputs, under which policy reference. A green screenshot without provenance is not enough for this context." },
  "for-incident-postmortems": { micro: "postmortems", tiny: "retro", phrase: "incident postmortems", situation: "in an incident postmortem", demand: "A postmortem re-runs the evidence after the fact, so the procedure must be reproducible from records alone, weeks after the original session ended.", bodyBlock: "Postmortem context re-runs evidence weeks later from records alone. Anything that depended on a live terminal state or a forgotten browser tab fails. Freeze fixtures as if a stranger will replay them next quarter." },
  "for-capacity-planning": { micro: "capacity", tiny: "capacity", phrase: "capacity planning", situation: "in capacity planning", demand: "Capacity work cares about behaviour as volume grows, so a sample-sized result is only useful when you also note how it scales with payload size and concurrency.", bodyBlock: "Capacity planning asks how behaviour changes as volume grows. Record sample size, concurrency notes, and where the browser path stops being representative. A single tiny fixture without scaling commentary is incomplete here." },
  "for-release-management": { micro: "cutover", tiny: "cutover", phrase: "release management", situation: "in release management", demand: "Release management wants a go/no-go signal: the check has to be decisive, fast enough to run at the gate, and safe to repeat on a rollback.", bodyBlock: "Release management wants a binary go/no-go that is fast at the gate and safe on rollback. Indeterminate \u201Cmaybe fine\u201D outcomes are process failures. A decisive check is worth more here than exploratory browsing." },
  "for-vendor-integration": { micro: "vendor work", tiny: "vendors", phrase: "vendor integrations", situation: "in a vendor integration", demand: "With a vendor you cannot change the other side, so the workflow has to isolate whether the defect is in their payload, your parsing, or the transport between them.", bodyBlock: "Vendor integrations assume you cannot patch the other side. Isolate whether the defect is their payload, your parsing, or the transport. Blame-shifting without a boundary test fails this context." },
  "for-data-governance": { micro: "governance", tiny: "lineage", phrase: "data governance", situation: "under data governance", demand: "Governance asks where the data went as much as what the result was, which is why a local, no-upload procedure is easier to approve than a hosted equivalent.", bodyBlock: "Data governance scores lineage as highly as correctness. Where did the bytes go? Who could see them? A correct answer that created an unapproved copy still fails. Prefer no-upload paths and explicit retention notes." },
  "for-service-mesh-debugging": { micro: "mesh debug", tiny: "mesh", phrase: "service mesh debugging", situation: "in service mesh debugging", demand: "In a mesh the payload passes through several hops, so the check has to be applied at each boundary to find the hop that changed it.", bodyBlock: "Service mesh debugging is hop-oriented. Apply the same check at each boundary until the mutating hop is identified. Inspecting one point without comparing hops misses the point." },
  "for-cost-optimization": { micro: "cost control", tiny: "cost", phrase: "cost optimisation", situation: "under cost pressure", demand: "Cost work rewards doing the check locally: an answer that needs no cluster, no job, and no egress is both faster and cheaper than the pipeline equivalent.", bodyBlock: "Cost optimisation rewards local answers: no cluster spin-up, no egress fees, no idle jobs. If the only approved path is an expensive pipeline, document why \u2014 otherwise the zero-infra verification is the better trade." },
  "for-performance-benchmarking": { micro: "benchmarks", tiny: "bench", phrase: "performance benchmarking", situation: "in performance benchmarking", demand: "Benchmarking needs a fixed baseline, so the input sample and settings have to be frozen before any comparison between runs means anything.", bodyBlock: "Benchmarking is meaningless without a frozen baseline. Lock the fixture and settings before comparing runs. Changing both the code and the sample in the same session invalidates this context." },
  "for-disaster-recovery": { micro: "DR drills", tiny: "DR", phrase: "disaster recovery drills", situation: "in a disaster recovery drill", demand: "A recovery drill assumes your usual tooling is unavailable, so a procedure that runs offline in a browser is exactly the kind that still works at the worst moment.", bodyBlock: "Disaster recovery drills assume familiar tooling is gone. Offline browser procedures that still work on a cold laptop beat anything that needs the broken control plane. Practice the degraded path, not the happy path." },
  "for-production-rollouts": { micro: "rollouts", tiny: "rollouts", phrase: "production rollouts", situation: "during a production rollout", demand: "During a rollout the check runs against both the old and the new version, and the interesting result is the difference between them rather than either one alone.", bodyBlock: "Production rollouts compare old versus new under the same fixture. The interesting artifact is the diff, not either side alone. Checking only one version answers a different question." },
  "for-observability-pipelines": { micro: "observability", tiny: "logs", phrase: "observability pipelines", situation: "in an observability pipeline", demand: "Observability pipelines silently drop malformed records, so validating the shape before ingestion is the difference between a usable dashboard and a misleading one.", bodyBlock: "Observability pipelines drop malformed records quietly. Validate shape before ingestion or the dashboard lies. This context treats pre-ingest verification as mandatory, not optional polish." }
};
var DEFAULT_STYLE = { micro: "in-browser", tiny: "browser", phrase: "directly in your browser", practice: "The operation runs locally in a browser tab, so it is quick to repeat and easy to share.", bodyBlock: "This fallback style keeps the work inside a browser tab so the loop stays short and shareable without installing tooling." };
var DEFAULT_CONTEXT = { micro: "daily work", tiny: "daily", phrase: "everyday engineering work", situation: "in everyday engineering work", demand: "The procedure is written to be repeatable during ordinary day-to-day engineering work.", bodyBlock: "Everyday engineering work needs a repeatable loop that fits between meetings without special ceremony." };
function styleVocab(page) {
  const base = STYLE_VOCAB[page.style] ?? DEFAULT_STYLE;
  const atom = STYLE_IDENTITY[page.style];
  return atom ? { ...base, micro: atom.micro, tiny: atom.tiny } : base;
}
__name(styleVocab, "styleVocab");
function contextVocab(page) {
  const base = CONTEXT_VOCAB[page.context] ?? DEFAULT_CONTEXT;
  const atom = CONTEXT_IDENTITY[page.context];
  return atom ? { ...base, micro: atom.micro, tiny: atom.tiny } : base;
}
__name(contextVocab, "contextVocab");
var TITLE_MAX2 = TITLE_MAX;
var DESCRIPTION_MIN = 150;
var DESCRIPTION_MAX = 160;
var SHORTENING_PLANS2 = [
  { tiers: [0, 0, 0, 0, 0, 0], compact: false },
  { tiers: [1, 0, 0, 0, 0, 0], compact: false },
  { tiers: [1, 1, 0, 0, 0, 0], compact: false },
  { tiers: [1, 1, 0, 1, 0, 0], compact: false },
  { tiers: [1, 1, 1, 1, 0, 0], compact: false },
  { tiers: [1, 1, 1, 2, 0, 0], compact: false },
  { tiers: [1, 1, 2, 2, 0, 0], compact: false },
  { tiers: [1, 1, 2, 2, 1, 0], compact: false },
  { tiers: [1, 1, 2, 2, 1, 1], compact: false },
  { tiers: [1, 2, 2, 2, 1, 1], compact: false },
  { tiers: [1, 2, 2, 2, 1, 1], compact: true }
];
function formsFor(page) {
  return identityFormsFor(page);
}
__name(formsFor, "formsFor");
function capitalise(value) {
  return sentence(value);
}
__name(capitalise, "capitalise");
function buildTitle(page, _forms) {
  return buildFiveAtomTitle(page);
}
__name(buildTitle, "buildTitle");
var DESCRIPTION_TAILS = [
  " Runs locally in your browser.",
  " No signup, no uploads.",
  " Includes a worked example.",
  " Free developer tool.",
  " Steps, pitfalls, and FAQ.",
  " Reproducible output.",
  " Private by default.",
  " Free.",
  " No account needed.",
  " Works offline."
];
function buildDescription(page, forms) {
  const style = styleVocab(page);
  const context = contextVocab(page);
  const tc = TASK_CONTEXT[page.task] ?? DEFAULT_TASK;
  let base = "";
  for (const { tiers: [i, t, a, k] } of SHORTENING_PLANS2) {
    base = repairIndefiniteArticles(uniqueTokens(
      `${capitalise(forms.intent[i])} with the ${forms.tool[t]} tool: ${withArticle(forms.audience[a])} workflow for ${forms.task[k]} ${style.phrase}, built for ${context.phrase}.`
    ));
    if (base.length <= DESCRIPTION_MAX) break;
  }
  if (base.length > DESCRIPTION_MAX) {
    base = base.slice(0, DESCRIPTION_MAX);
    const lastSpace = base.lastIndexOf(" ");
    if (lastSpace > DESCRIPTION_MIN) base = base.slice(0, lastSpace);
    base = repairIndefiniteArticles(uniqueTokens(`${base.replace(/[\s,;:.–—-]+$/, "")}.`));
  }
  const tails = [
    ` Keep ${tc.evidence}.`,
    ` Avoid ${tc.failure}.`,
    ...DESCRIPTION_TAILS
  ];
  const used = /* @__PURE__ */ new Set();
  while (base.length < DESCRIPTION_MIN) {
    let chosen = -1;
    for (let i = 0; i < tails.length; i += 1) {
      if (used.has(i)) continue;
      const next = repairIndefiniteArticles(uniqueTokens(base + tails[i]));
      if (next.length > DESCRIPTION_MAX) continue;
      if (next.length <= base.length) continue;
      if (chosen === -1 || tails[i].length > tails[chosen].length) chosen = i;
    }
    if (chosen === -1) break;
    used.add(chosen);
    base = repairIndefiniteArticles(uniqueTokens(base + tails[chosen]));
  }
  if (base.length < DESCRIPTION_MIN) {
    const rescue = [
      " OK.",
      " Now.",
      " Fit.",
      " Pass.",
      " Run.",
      " Local fixture.",
      " Private tab.",
      " Offline pass.",
      " Replay pack.",
      " Signed result.",
      " Deterministic output."
    ];
    for (const pad of rescue) {
      const next = uniqueTokens(base + pad);
      if (next.length >= DESCRIPTION_MIN && next.length <= DESCRIPTION_MAX) {
        base = next;
        break;
      }
    }
  }
  if (metaEndsWithTrailingConjunction(base)) {
    const repaired = repairIndefiniteArticles(uniqueTokens(`${base.replace(/[\s,;:.–—-]+$/, "")} locally.`));
    if (repaired.length >= DESCRIPTION_MIN && repaired.length <= DESCRIPTION_MAX && !metaEndsWithTrailingConjunction(repaired)) {
      base = repaired;
    }
  }
  return base;
}
__name(buildDescription, "buildDescription");
function buildH1(page, forms) {
  return buildTitle(page, forms);
}
__name(buildH1, "buildH1");
function buildIdentity(page) {
  const forms = formsFor(page);
  const title2 = buildTitle(page, forms);
  const description = buildDescription(page, forms);
  const h1 = buildH1(page, forms);
  return { title: title2, description, h1 };
}
__name(buildIdentity, "buildIdentity");
function pageKernel(page) {
  const ac = AUDIENCE_CONTEXT[page.audience] ?? DEFAULT_AUDIENCE;
  const tc = TASK_CONTEXT[page.task] ?? DEFAULT_TASK;
  const sv = styleVocab(page);
  const cv = contextVocab(page);
  return {
    cluster: page.cluster,
    tool: page.tool,
    intent: page.intent,
    audience: page.audience,
    task: page.task,
    style: page.style,
    context: page.context,
    slug: page.slug,
    toolLabel: toolName(page.tool),
    intentLabel: label(page.intent),
    jobNoun: intentMicro(page.intent),
    jobGerund: gerund(page.intent),
    clusterField: (CLUSTER_DOMAIN[page.cluster] ?? { field: `${page.cluster} work` }).field,
    audienceLabel: label(page.audience),
    audiencePlural: pluralRole(page.audience),
    taskPhrase: TASK_PHRASE[page.task] ?? label(page.task),
    stylePhrase: sv.phrase,
    styleMicro: sv.micro,
    styleTiny: oneToken(page.style),
    contextPhrase: cv.phrase,
    contextMicro: cv.micro,
    contextTiny: oneToken(page.context),
    jobTiny: oneToken(page.intent),
    jobAtom: tokenAtom(label(page.intent)),
    audienceTiny: oneToken(page.audience),
    taskTiny: oneToken(page.task),
    toolTiny: oneToken(page.tool),
    contextSituation: cv.situation,
    audienceFocus: ac.focus,
    audienceConcern: ac.concern,
    taskScenario: tc.scenario,
    taskOutcome: tc.outcome,
    taskUrgency: tc.urgency,
    taskEvidence: tc.evidence,
    taskFailure: tc.failure
  };
}
__name(pageKernel, "pageKernel");
function buildContent(page) {
  const k = pageKernel(page);
  const tk = toolKnowledge(page.tool);
  const ik = intentKernel(page.intent);
  const identity = buildIdentity(page);
  const plan = planDocument(k);
  const tn = k.toolLabel;
  const li = k.intentLabel;
  const intro = variedIntro(k, tk, ik);
  const entity = entityFraming(k, tk, ik);
  const decision = variedDecision(k, tk, ik);
  const acceptance = variedAcceptance(k, tk, ik, plan);
  const keyTakeaways = variedTakeaways(k, ik);
  const steps = variedSteps(k, tk, ik, plan);
  const pitfalls = variedPitfalls(k, tk, ik, plan);
  const comparison = variedComparison(k, plan);
  const glossary = variedGlossary(k, tk, ik, plan);
  const faq = variedFaq(k, tk, ik, plan);
  const workedExample = buildWorkedExample(page);
  const related = buildRelated(page);
  const snippets = [...uniqueSnippets(k, tk, ik, plan), ...buildExecutablePack(k, plan)];
  const matrix = buildCompatMatrix(k, plan);
  const branches = buildBranchTree(k, plan);
  const artifact = contextArtifact(k);
  const job = taskGuide(k);
  job.section.heading = "Job";
  job.section.paragraphs = comboJobParagraphs(k);
  job.section.list = comboJobList(k);
  const sections = [
    job.section,
    {
      id: "context",
      heading: `${k.contextMicro} constraint`,
      paragraphs: comboContextParagraphs(k)
    },
    {
      id: "audience",
      heading: `${k.audiencePlural} desk`,
      paragraphs: comboAudienceParagraphs(k),
      list: comboAudienceList(k)
    },
    {
      id: "practice",
      heading: practiceHeading(k),
      paragraphs: comboPracticeParagraphs(k)
    }
  ];
  const keywords = Array.from(new Set(
    uniqueTokens([
      intentKernelLabel(page.intent, li),
      tn,
      page.cluster,
      li,
      "browser developer tool"
    ].join(" ")).split(" ")
  ));
  return {
    title: identity.title,
    description: identity.description,
    h1: identity.h1,
    intro,
    entity,
    decision: { ...decision, heading: ownHeading(k, "decision", decision.heading) },
    acceptance,
    keyTakeaways,
    steps,
    pitfalls,
    comparison,
    glossary,
    faq,
    keywords,
    workedExample,
    related,
    sections: sections.map((section) => ({
      ...section,
      heading: ownHeading(k, headingSlotForSectionId(section.id), section.heading)
    })),
    plan,
    snippets,
    artifact: { ...artifact, heading: ownHeading(k, "artifact", artifact.heading) },
    matrix,
    branches
  };
}
__name(buildContent, "buildContent");
function intentKernelLabel(intent, fallback) {
  return fallback || intent.replace(/-/g, " ");
}
__name(intentKernelLabel, "intentKernelLabel");
function taskExampleFields(task, fixtureId2, recordId) {
  switch (task) {
    case "debug-production-issue":
      return { incidentId: `inc-${recordId}`, capturedAt: "2026-08-20T13:40:00Z", severity: "sev-2" };
    case "prepare-api-response":
      return { httpStatus: 200, schema: "response.v1", contentType: "application/json" };
    case "clean-up-payload":
      return { droppedKeys: 0, rewritten: fixtureId2, keepUnknown: false };
    case "sanitize-user-input":
      return { origin: "user-form", allowHtml: false, maxBytes: 4096 };
    case "prepare-query-parameters":
      return { spaceEncoding: "%20", repeatArrays: true };
    case "inspect-encoded-payload":
      return { alphabet: "url-safe", padding: true };
    case "trace-request":
      return { hop: "ingress", nextHop: "service", traceId: fixtureId2 };
    case "validate-auth-token":
      return { alg: "HS256", verifySignature: true, productionToken: false };
    case "review-config-change":
      return { beforeSha: fixtureId2.slice(0, 12), environment: "staging" };
    case "migrate-legacy-system":
      return { sourceSystem: "legacy", targetSystem: "current", pairedId: recordId };
    case "prepare-deployment-artifact":
      return { artifact: `${fixtureId2}.tgz`, minify: true };
    case "document-api-endpoint":
      return { exampleOf: "success-body", contractTest: true };
    case "optimize-build-pipeline":
      return { budgetMs: 9e4, golden: `${fixtureId2}.json` };
    case "resolve-merge-conflict":
      return { ours: "HEAD", theirs: "origin/main", replayable: true };
    case "prepare-security-audit":
      return { control: "input-validation", regenerable: true };
    case "generate-test-fixtures":
      return { positive: true, negativeTwin: `neg-${fixtureId2}` };
    default:
      return { fixtureId: fixtureId2, recordId };
  }
}
__name(taskExampleFields, "taskExampleFields");
function buildWorkedExample(page) {
  const { tool, slug, task } = page;
  let x = (hashString(slug) ^ 2654435769) >>> 0;
  const rnd = /* @__PURE__ */ __name(() => {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    return x;
  }, "rnd");
  const hex3 = /* @__PURE__ */ __name((n) => Array.from({ length: n }, () => "0123456789abcdef"[rnd() % 16]).join(""), "hex");
  const fields = ["userId", "orderId", "sessionId", "traceId", "tenantId", "requestId", "jobId", "batchId"];
  const f1 = fields[rnd() % fields.length];
  let f2 = fields[rnd() % fields.length];
  if (f2 === f1) f2 = fields[(fields.indexOf(f1) + 1) % fields.length];
  const fixtureId2 = `fx-${hex3(8)}`;
  const recordId = 1e3 + rnd() % 9e3;
  const extra = taskExampleFields(task, fixtureId2, recordId);
  const sampleObj = { [f1]: fixtureId2, [f2]: recordId, ...extra };
  const sample = JSON.stringify(sampleObj);
  let inputLabel = "Input";
  let outputLabel = "Output";
  let input = sample;
  let output;
  switch (tool) {
    case "json-to-typescript":
      outputLabel = "generated interface";
      output = `interface Record${recordId} {
  ${f1}: string;
  ${f2}: number;
}`;
      break;
    case "hash-generator":
      inputLabel = "message";
      outputLabel = "SHA-256 (representative)";
      input = fixtureId2;
      output = hex3(64);
      break;
    case "uuid-generator":
      inputLabel = "namespace seed";
      outputLabel = "UUID v4";
      input = slug;
      output = `${hex3(8)}-${hex3(4)}-4${hex3(3)}-${"89ab"[rnd() % 4]}${hex3(3)}-${hex3(12)}`;
      break;
    case "base64-encode-decode":
      inputLabel = "plaintext";
      outputLabel = "Base64";
      input = `${f1}:${fixtureId2}`;
      output = toBase64(input);
      break;
    case "jwt-decoder": {
      inputLabel = "JWT (header.payload.signature)";
      outputLabel = "decoded payload";
      const header = toBase64('{"alg":"HS256","typ":"JWT"}').replace(/=+$/, "");
      const payload = toBase64(`{"sub":"${fixtureId2}","${f1}":${recordId},"iat":1700000000}`).replace(/=+$/, "");
      input = `${header}.${payload}.${hex3(16)}`;
      output = `{
  "sub": "${fixtureId2}",
  "${f1}": ${recordId},
  "iat": 1700000000
}`;
      break;
    }
    default:
      try {
        output = JSON.stringify(JSON.parse(sample), null, 2);
      } catch {
        output = sample;
      }
  }
  const k = pageKernel(page);
  const note = comboExampleNote(k);
  return { inputLabel, input, outputLabel, output, note };
}
__name(buildWorkedExample, "buildWorkedExample");
function toBase64(input) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let output = "";
  let i = 0;
  while (i < input.length) {
    const c1 = input.charCodeAt(i++) & 255;
    const c2 = i < input.length ? input.charCodeAt(i++) & 255 : NaN;
    const c3 = i < input.length ? input.charCodeAt(i++) & 255 : NaN;
    const e1 = c1 >> 2;
    const e2 = (c1 & 3) << 4 | (Number.isNaN(c2) ? 0 : c2 >> 4);
    const e3 = Number.isNaN(c2) ? 64 : (c2 & 15) << 2 | (Number.isNaN(c3) ? 0 : c3 >> 6);
    const e4 = Number.isNaN(c3) ? 64 : c3 & 63;
    output += chars[e1] + chars[e2] + (e3 === 64 ? "=" : chars[e3]) + (e4 === 64 ? "=" : chars[e4]);
  }
  return output;
}
__name(toBase64, "toBase64");
function pageAt(pairIndex, audienceIndex, taskIndex, modifier) {
  pairIndex = (pairIndex % PAIRS.length + PAIRS.length) % PAIRS.length;
  audienceIndex = (audienceIndex % AUDIENCES.length + AUDIENCES.length) % AUDIENCES.length;
  taskIndex = (taskIndex % TASKS.length + TASKS.length) % TASKS.length;
  modifier = (modifier % MODIFIER_COUNT + MODIFIER_COUNT) % MODIFIER_COUNT;
  const raw = indexForCombination(pairIndex, audienceIndex, taskIndex, modifier);
  if (raw < CORPUS_SIZE) return pageForIndex(raw);
  const pairStart = pairIndex * PER_PAIR;
  if (pairStart >= CORPUS_SIZE) return pageForIndex((raw % CORPUS_SIZE + CORPUS_SIZE) % CORPUS_SIZE);
  const available = CORPUS_SIZE - pairStart;
  return pageForIndex(pairStart + (raw % available + available) % available);
}
__name(pageAt, "pageAt");
function nextPairWhere(start, pred) {
  for (let i = 1; i <= PAIRS.length; i += 1) {
    const idx = (start + i) % PAIRS.length;
    const pair = PAIRS[idx];
    if (pair && pred(pair)) return idx;
  }
  return (start + 1) % PAIRS.length;
}
__name(nextPairWhere, "nextPairWhere");
function buildRelated(page) {
  const seed = stableHash(page.slug);
  const out = [];
  const seen = /* @__PURE__ */ new Set([page.slug]);
  const pairIndex = Math.floor(page.index / PER_PAIR);
  const audienceIndex = AUDIENCES.indexOf(page.audience);
  const taskIndex = TASKS.indexOf(page.task);
  const styleIndex = Math.floor(page.modifier / MODIFIER_CONTEXTS.length);
  const ctxIndex = page.modifier % MODIFIER_CONTEXTS.length;
  const push = /* @__PURE__ */ __name((target, rel, prefix) => {
    if (!target || seen.has(target.slug)) return;
    seen.add(target.slug);
    out.push({
      slug: target.slug,
      rel,
      label: uniqueTokens(`${prefix}: ${title(target.intent)} for ${pluralRole(target.audience)} (${styleVocab(target).micro} \xB7 ${contextVocab(target).micro}${target.tool !== page.tool ? ` \xB7 ${IDENTITY_TOOL[target.tool] ?? toolName(target.tool)}` : ""})`)
    });
  }, "push");
  const scanTask = /* @__PURE__ */ __name((dir) => {
    for (let t = 1; t < TASKS.length; t += 1) {
      const cand = pageAt(pairIndex, audienceIndex, (taskIndex + dir * t + TASKS.length * 8) % TASKS.length, page.modifier);
      if (cand && cand.slug !== page.slug && cand.task !== page.task) return cand;
    }
    return void 0;
  }, "scanTask");
  push(scanTask(1), "next-task", "Next job");
  push(scanTask(-1), "prev-task", "Prior job");
  const observeCtx = Math.max(0, page.context === "for-observability-pipelines" ? MODIFIER_CONTEXTS.indexOf("for-time-sensitive-incidents") : MODIFIER_CONTEXTS.indexOf("for-observability-pipelines"));
  push(pageAt(pairIndex, audienceIndex, taskIndex, styleIndex * MODIFIER_CONTEXTS.length + observeCtx), "observe", "Then monitor");
  const rolloutCtx = Math.max(0, page.context === "for-production-rollouts" ? MODIFIER_CONTEXTS.indexOf("for-release-management") : MODIFIER_CONTEXTS.indexOf("for-production-rollouts"));
  push(pageAt(pairIndex, audienceIndex, taskIndex, styleIndex * MODIFIER_CONTEXTS.length + rolloutCtx), "rollout", "Then ship");
  const methodStyle = Math.max(0, page.style === "as-part-of-ci-cd-pipeline" ? MODIFIER_STYLES.indexOf("directly-in-your-browser") : MODIFIER_STYLES.indexOf("as-part-of-ci-cd-pipeline"));
  const methodHop = pageAt(pairIndex, audienceIndex, taskIndex, methodStyle * MODIFIER_CONTEXTS.length + ctxIndex);
  push(methodHop && methodHop.style !== page.style ? methodHop : pageAt(pairIndex, audienceIndex, taskIndex, (styleIndex + 1) % MODIFIER_STYLES.length * MODIFIER_CONTEXTS.length + ctxIndex), "method", "Same job, other method");
  const scanAudience = /* @__PURE__ */ __name(() => {
    for (let a = 1; a < AUDIENCES.length; a += 1) {
      const cand = pageAt(pairIndex, (audienceIndex + a) % AUDIENCES.length, taskIndex, page.modifier);
      if (cand && cand.slug !== page.slug && cand.audience !== page.audience) return cand;
    }
    return void 0;
  }, "scanAudience");
  push(scanAudience(), "audience", "Same job, other reader");
  const intentPair = nextPairWhere(pairIndex, ([, tool, intent]) => tool === page.tool && intent !== page.intent);
  push(pageAt(intentPair, audienceIndex, taskIndex, page.modifier), "intent", "Same tool, other job");
  const toolPair = nextPairWhere(pairIndex, ([cluster, tool]) => cluster === page.cluster && tool !== page.tool);
  push(pageAt(toolPair, audienceIndex, taskIndex, page.modifier), "tool", "Same cluster, other tool");
  const stride = 1 + seed % 9973 * 2;
  let cursor = page.index;
  for (let k = 0; out.length < 16 && k < 64; k += 1) {
    cursor = (cursor + stride) % CORPUS_SIZE;
    const target = pageForIndex(cursor);
    if (!target || seen.has(target.slug)) continue;
    seen.add(target.slug);
    const sameTool = target.tool === page.tool;
    out.push({
      slug: target.slug,
      rel: "discover",
      label: uniqueTokens(sameTool ? `${title(target.intent)} for ${pluralRole(target.audience)} (${styleVocab(target).micro} \xB7 ${contextVocab(target).micro})` : `${title(target.intent)} with ${IDENTITY_TOOL[target.tool] ?? toolName(target.tool)} (${styleVocab(target).micro} \xB7 ${contextVocab(target).micro})`)
    });
  }
  for (let k = 0; out.length < 20 && k < 12; k += 1) {
    const offset = 1 + (seed >>> k % 16) % (PER_PAIR - 1);
    const neighbour = pageForIndex((pairIndex * PER_PAIR + (page.index + offset) % PER_PAIR) % CORPUS_SIZE);
    if (!neighbour || seen.has(neighbour.slug)) continue;
    if (neighbour.tool !== page.tool && neighbour.cluster !== page.cluster) continue;
    seen.add(neighbour.slug);
    out.push({
      slug: neighbour.slug,
      rel: "cluster",
      label: uniqueTokens(neighbour.tool === page.tool ? `${title(neighbour.intent)} for ${pluralRole(neighbour.audience)} (${styleVocab(neighbour).micro} \xB7 ${contextVocab(neighbour).micro})` : `${title(neighbour.intent)} with ${IDENTITY_TOOL[neighbour.tool] ?? toolName(neighbour.tool)} (${styleVocab(neighbour).micro} \xB7 ${contextVocab(neighbour).micro})`)
    });
  }
  return out;
}
__name(buildRelated, "buildRelated");
var GUIDE_BY_TOOL = {
  "json-formatter": { slug: "json-validation-formatting", title: "JSON validation and formatting" },
  "json-to-typescript": { slug: "json-to-types", title: "JSON to TypeScript types" },
  "base64-encode-decode": { slug: "base64-usage", title: "Base64 encode and decode" },
  "url-encode-decode": { slug: "url-encoding-pitfalls", title: "URL encoding pitfalls" },
  "html-entity-encode-decode": { slug: "encoding-pitfalls-deep-dive", title: "Encoding pitfalls deep dive" },
  "hash-generator": { slug: "hashing-integrity", title: "Hashing and integrity" },
  "uuid-generator": { slug: "hashing-integrity", title: "Hashing and integrity" },
  "jwt-decoder": { slug: "jwt-decoding-browser", title: "JWT decoding in the browser" },
  "text-case-converter": { slug: "text-transformations", title: "Text transformations" },
  "diff-checker": { slug: "diffing-techniques", title: "Diffing techniques" },
  "regex-tester": { slug: "regex-testing-debugging", title: "Regex testing and debugging" },
  "sql-formatter": { slug: "sql-formatting", title: "SQL formatting" },
  "css-minifier": { slug: "minification-basics", title: "Minification basics" },
  "markdown-preview": { slug: "markdown-preview-safety", title: "Markdown preview safety" },
  "cron-helper": { slug: "api-contract-validation-deep-dive", title: "API contract validation" }
};
var STYLE = "body{font:16px/1.65 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#172033;background:#fff;margin:0;padding-bottom:50px}.wrap{max-width:820px;margin:0 auto;padding:28px 20px 64px}nav.crumbs{font-size:14px;color:#5a6a82}a{color:#0a5bd6}h1{font-size:2rem;line-height:1.2;margin:.4em 0}h2{font-size:1.4rem;margin:1.6em 0 .5em;border-top:1px solid #e6eaf0;padding-top:1.1em}h3{font-size:1.05rem;margin:1.2em 0 .3em}code,pre{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}code{background:#f3f5f8;padding:2px 5px;border-radius:4px;font-size:.92em}pre{background:#0f1626;color:#e6edf7;padding:14px 16px;border-radius:8px;overflow:auto;font-size:.86rem;line-height:1.5}table{border-collapse:collapse;width:100%;font-size:.95rem}th,td{border:1px solid #dde3ec;padding:8px 10px;text-align:left;vertical-align:top}th{background:#f6f8fb}ul,ol{padding-left:1.3em}li{margin:.35em 0}dl dt{font-weight:600;margin-top:.7em}dl dd{margin:0 0 .2em}.lead{font-size:1.08rem;color:#33405a}.tk{background:#f6f8fb;border:1px solid #e2e8f2;border-radius:10px;padding:14px 18px}.meta{font-size:.85rem;color:#5a6a82}.cta{background:#eef4ff;border:1px solid #cfe0ff;border-radius:10px;padding:12px 16px;margin:18px 0}.links a{display:inline-block;margin:0 12px 8px 0}footer{margin-top:3em;border-top:1px solid #e6eaf0;padding-top:1.2em;font-size:.9rem;color:#5a6a82}";
function renderList(items, ordered = false) {
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</${tag}>`;
}
__name(renderList, "renderList");
function countPhrase(haystack, needle) {
  if (!needle) return 0;
  const lowerHay = haystack.toLowerCase();
  const lowerNeedle = needle.toLowerCase();
  let count = 0;
  let pos = 0;
  while (true) {
    const idx = lowerHay.indexOf(lowerNeedle, pos);
    if (idx === -1) return count;
    count += 1;
    pos = idx + lowerNeedle.length;
  }
}
__name(countPhrase, "countPhrase");
var FORBIDDEN_PROSE = [
  "sibling",
  "this url",
  "these urls",
  "other urls",
  "wrong url",
  "a different url",
  "neighbouring url",
  "coordinate lock",
  "modifier fingerprint",
  "for crawlers",
  "grounding",
  "crawl budget",
  "jaccard",
  "near-duplicate",
  "doorway",
  "keyword",
  "reshuffled",
  "single-topic focus is what makes the page eligible",
  // Telegram tails from the old comboLine salad. If these reappear, Bing
  // again sees 1700 words that do not form a sentence.
  "omit pretty-print",
  "halt copies",
  "nix homebrew",
  "dump maybe-fine",
  "shed crutches",
  "mute huddles",
  "outlaw nicknames",
  "dismiss green-ui",
  "bin toys",
  "quash folklore",
  "before clock",
  "after join",
  "ahead rollback",
  "ahead ingest",
  "without brew",
  "without huddle"
];
var LOWERCASE_ACRONYMS = ["json", "sql", "css", "html", "jwt", "uuid", "api", "url", "xss", "csv", "yaml", "utf"];
function auditServedCopy(html, page) {
  const issues = [];
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  const withoutCode = main.replace(/<pre[\s\S]*?<\/pre>/gi, " ").replace(/<code[\s\S]*?<\/code>/gi, " ");
  const text = withoutCode.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ");
  const lower = text.toLowerCase();
  for (const marker of FORBIDDEN_PROSE) {
    if (lower.includes(marker)) issues.push(`process vocabulary in reader-facing copy: "${marker}"`);
  }
  for (const acronym of LOWERCASE_ACRONYMS) {
    if (new RegExp(`(^|[\\s("'])${acronym}([\\s.,;:)"']|$)`).test(text)) {
      issues.push(`acronym printed lowercase: "${acronym}"`);
    }
  }
  for (const [, article, word] of text.matchAll(/\b(an?) ([A-Za-z][\w-]*)/g)) {
    const expected = articleFor(word);
    if (article.toLowerCase() !== expected) {
      issues.push(`wrong article: "${article} ${word}" should be "${expected} ${word}"`);
    }
  }
  for (const [, block] of withoutCode.matchAll(/<(?:p|li|dd)[^>]*>([\s\S]*?)<\/(?:p|li|dd)>/gi)) {
    const plain = block.replace(/<[^>]+>/g, "").trim();
    if (plain && /^[a-z]/.test(plain) && !LOWERCASE_ACRONYMS.includes(plain.split(" ")[0].toLowerCase())) {
      issues.push(`block starts lowercase: "${plain.slice(0, 60)}"`);
    }
  }
  for (const [, block] of withoutCode.matchAll(/<(?:p|li|dd|h[123])[^>]*>([\s\S]*?)<\/(?:p|li|dd|h[123])>/gi)) {
    const plain = block.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    for (const pattern of [/ {2,}/, / [,.;:]/, /\b(\w+) \1\b/i, /\bmaking [a-z]+ [a-z]+ possible\b/]) {
      const match2 = plain.match(pattern);
      if (match2) issues.push(`copy-editing defect: "${match2[0].trim()}"`);
    }
  }
  const sv = styleVocab(page).phrase;
  const cv = contextVocab(page).phrase;
  const styleCount = countPhrase(lower, sv);
  const contextCount = countPhrase(lower, cv);
  if (styleCount > 12) issues.push(`style phrase "${sv}" repeated ${styleCount}\xD7 (keyword stuffing)`);
  if (contextCount > 12) issues.push(`context phrase "${cv}" repeated ${contextCount}\xD7 (keyword stuffing)`);
  const genericHeadings = [
    "what this page is about",
    "key takeaways",
    "copy-paste snippets for this procedure",
    "how this compares to other approaches",
    "frequently asked questions",
    "common pitfalls to avoid",
    "related guides and tools",
    "worked example",
    ...FORBIDDEN_SKELETON_HEADINGS
  ];
  const headingTexts = [...withoutCode.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)].map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
  for (const heading of genericHeadings) {
    if (headingTexts.some((h) => h.toLowerCase() === heading)) {
      issues.push(`generic template heading: "${heading}"`);
    }
  }
  for (const heading of headingTexts) {
    if (!headingLooksOwned(heading)) {
      issues.push(`heading missing unique English stamp: "${heading.slice(0, 80)}"`);
    }
    if (/\([a-z0-9-]+,[a-z0-9-]+,[a-z0-9-]+,/.test(heading)) {
      issues.push(`heading dumps slug coordinates: "${heading.slice(0, 80)}"`);
    }
  }
  const h1Count = [...withoutCode.matchAll(/<h1\b/gi)].length;
  if (h1Count !== 1) issues.push(`expected 1 H1, found ${h1Count}`);
  if (/<h[4-6]\b/i.test(html)) issues.push("heading skips to H4+ (including chrome outside <main>)");
  const headingLevels = [...withoutCode.matchAll(/<h([1-3])\b/gi)].map((m) => Number(m[1]));
  for (let i = 1; i < headingLevels.length; i += 1) {
    if (headingLevels[i] > headingLevels[i - 1] + 1) {
      issues.push(`heading hierarchy skip h${headingLevels[i - 1]} \u2192 h${headingLevels[i]}`);
    }
  }
  if (/<th>parameter<\/th>/i.test(withoutCode) && /<th>this guide<\/th>/i.test(withoutCode)) {
    issues.push("CMS-style parameter table (job/tool/method/setting) \u2014 auto-generated signal");
  }
  if (!/<section\b[^>]*id=["']artifact["']/i.test(html)) {
    issues.push("missing setting-specific evidence pack (artifact)");
  }
  if (!/<section\b[^>]*id=["']practice["']/i.test(html)) {
    issues.push("missing method-specific practice section (style prose was planned but not rendered)");
  }
  if (!/data-compat-matrix/.test(html) || (html.match(/data-error-code=/g) || []).length < 3) {
    issues.push("missing unique compat/error matrix (3 fault rows)");
  }
  if (!/FROM\s+\S+/i.test(html) || !/set -euo pipefail/.test(html)) {
    issues.push("missing executable Dockerfile or Bash replay");
  }
  if (!/data-branch-tree/.test(html) || (html.match(/data-branch=/g) || []).length < 3) {
    issues.push("missing if/then edge-case tree");
  }
  if ((html.match(/data-rel="(?:next-task|observe|method|intent)"/g) || []).length < 4) {
    issues.push("missing semantic next-job / monitor / method / intent hops");
  }
  const leadMatch = html.match(/<p class="lead"[^>]*>([\s\S]*?)<\/p>/i);
  if (leadMatch) {
    const lead = leadMatch[1].replace(/<[^>]+>/g, " ").toLowerCase();
    const who = pluralRole(page.audience).toLowerCase();
    const scene = (TASK_CONTEXT[page.task]?.scenario ?? "").toLowerCase();
    const namedAudience = who.split(/\s+/).some((w) => w.length > 4 && lead.includes(w)) || lead.includes(oneToken(page.audience).toLowerCase()) || lead.includes(tokenAtom(label(page.intent)).toLowerCase());
    const namedTask = scene.split(/\s+/).some((w) => w.length > 5 && lead.includes(w));
    if (!namedAudience && !namedTask) {
      issues.push("opening does not name the audience or the task this independent guide is for");
    }
  }
  const servedTitle = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
  const servedH1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const servedDesc = (html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1] ?? "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').trim();
  if (hasDuplicateContentTokens(servedTitle)) issues.push(`title repeats a token/stem: "${servedTitle}"`);
  if (hasDuplicateContentTokens(servedH1)) issues.push(`h1 repeats a token/stem: "${servedH1}"`);
  if (hasDuplicateContentTokens(servedDesc)) issues.push("meta description repeats a token/stem");
  for (const [, article, word] of servedDesc.matchAll(/\b(an?) ([A-Za-z][\w-]*)/g)) {
    const expected = articleFor(word);
    if (article.toLowerCase() !== expected) {
      issues.push(`wrong article in description: "${article} ${word}" should be "${expected} ${word}"`);
    }
  }
  for (const heading of headingTexts) {
    const visible = heading.split(" \u2014 ")[0] ?? heading;
    if (hasDuplicateContentTokens(visible)) issues.push(`heading repeats a token/stem: "${heading.slice(0, 80)}"`);
  }
  const densityText = `${servedTitle} ${servedH1} ${text.replace(/\([^)]*\)/g, " ")}`;
  const density = topKeywordDensity(densityText);
  const wordCount = density.words;
  const hitCap = maxKeywordHits(Math.max(wordCount, 1));
  if (density.density > MAX_KEYWORD_DENSITY) {
    issues.push(`keyword density ${(density.density * 100).toFixed(2)}% for "${density.word}" (${density.count}/${wordCount}, cap ${hitCap} / ${(MAX_KEYWORD_DENSITY * 100).toFixed(1)}%)`);
  }
  return issues;
}
__name(auditServedCopy, "auditServedCopy");
function genreHeading(id, page, c) {
  const k = pageKernel(page);
  const short = {
    entity: "Entity",
    takeaways: "Stop-bar",
    acceptance: "Done-when",
    steps: "Procedure",
    example: "Fixture",
    snippets: "Samples",
    pitfalls: "Mistakes",
    comparison: "Other-method",
    glossary: "Terms",
    matrix: "Fault-table",
    branches: "Forks",
    faq: "Questions",
    decision: c.decision.heading
  };
  const raw = short[id] ?? c.decision.heading;
  return ownHeading(k, id === "decision" ? "decision" : id, raw);
}
__name(genreHeading, "genreHeading");
function renderProgrammaticPage(page, origin) {
  const c = buildContent(page);
  const canonical2 = `${origin}/k/${page.slug}`;
  const isThin = (c.sections?.reduce((acc, s) => acc + (s.paragraphs?.join(" ").length || 0), 0) || 0) < 900;
  const toolSlug = page.tool;
  const clusterLabel = uniqueTokens(title(page.cluster));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: c.h1,
      description: c.description,
      url: canonical2,
      image: `${origin}/opengraph-image.png`,
      datePublished: "2024-01-15T00:00:00.000Z",
      dateModified: CONTENT_UPDATED_AT,
      inLanguage: "en",
      isAccessibleForFree: true,
      keywords: c.keywords.join(", "),
      author: { "@type": "Organization", name: "DevSolve Editorial Team", url: `${origin}/about` },
      publisher: { "@type": "Organization", name: "DevSolve", url: origin, logo: { "@type": "ImageObject", url: `${origin}/favicon.svg` } },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical2 },
      about: [
        { "@type": "Thing", name: uniqueTokens(`${label(page.intent)} with ${IDENTITY_TOOL[page.tool] ?? toolName(page.tool)}`) },
        { "@type": "DefinedTerm", name: uniqueTokens(c.entity.name), description: uniqueTokens(c.entity.definition) }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${origin}/k` },
        { "@type": "ListItem", position: 3, name: clusterLabel, item: `${origin}/g/${page.cluster}` },
        { "@type": "ListItem", position: 4, name: c.title, item: canonical2 }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: uniqueTokens(`Related ${label(page.intent)} procedures`),
      itemListElement: c.related.slice(0, 10).map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${origin}/k/${r.slug}`,
        name: r.label
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: c.h1,
      description: c.description,
      step: c.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: `Step ${i + 1}`, text: s }))
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } }))
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: toolName(page.tool),
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web Browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    }
  ];
  const jsonLdHtml = jsonLd.map((obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}<\/script>`).join("");
  const head = `<!doctype html><html lang="en"><head><meta charset="utf-8">` + jsonLdHtml + `<meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(c.title)}</title><meta name="description" content="${escapeHtml(c.description)}"><meta name="keywords" content="${escapeHtml(c.keywords.join(", "))}"><link rel="canonical" href="${escapeHtml(canonical2)}"><meta name="robots" content="${isThin ? "noindex,follow" : "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1"}"><meta name="author" content="DevSolve Editorial Team"><meta property="og:type" content="article"><meta property="og:site_name" content="DevSolve"><meta property="og:title" content="${escapeHtml(c.title)}"><meta property="og:description" content="${escapeHtml(c.description)}"><meta property="og:url" content="${escapeHtml(canonical2)}"><meta property="og:image" content="${escapeHtml(origin)}/opengraph-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/png"><meta property="og:image:alt" content="${escapeHtml(c.title)} social preview"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@devsolveai"><meta name="twitter:title" content="${escapeHtml(c.title)}"><meta name="twitter:description" content="${escapeHtml(c.description)}"><meta name="twitter:image" content="${escapeHtml(origin)}/opengraph-image.png"><meta name="twitter:image:alt" content="${escapeHtml(c.title)} social preview"><link rel="alternate" type="application/rss+xml" title="DevSolve" href="${escapeHtml(origin)}/feed.xml"><style>${STYLE}</style></head>`;
  const crumbs = `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">DevSolve</a> / <a href="/k">Guides</a> / <a href="/g/${escapeHtml(page.cluster)}">${escapeHtml(clusterLabel)}</a> / <span>${escapeHtml(c.title)}</span></nav>`;
  const intro = c.intro.map((p, i) => `<p class="lead"${i === 0 ? " data-snippet" : ""}>${escapeHtml(p)}</p>`).join("");
  const entity = `<section id="entity" data-entity aria-labelledby="entity-heading"><h2 id="entity-heading">${escapeHtml(genreHeading("entity", page, c))}</h2><dl><dt>${escapeHtml(uniqueTokens(c.entity.name))}</dt><dd data-snippet>${escapeHtml(uniqueTokens(c.entity.definition))}</dd></dl><p class="meta">Aliases: ${c.entity.alsoKnownAs.map((a) => escapeHtml(a)).join(" \xB7 ")}</p></section>`;
  const takeaways = `<section aria-labelledby="key-takeaways"><h2 id="key-takeaways">${escapeHtml(genreHeading("takeaways", page, c))}</h2><div class="tk" data-snippet>${renderList(c.keyTakeaways)}</div></section>`;
  const toolCta = `<p class="cta"><a href="/tools/${escapeHtml(toolSlug)}"><strong>Open the ${escapeHtml(toolName(page.tool))} tool</strong></a> \u2014 runs in your browser, nothing is uploaded. Or read the walkthrough below.</p>`;
  const decision = `<section id="decision" data-decision aria-labelledby="decision-heading"><h2 id="decision-heading">${escapeHtml(genreHeading("decision", page, c))}</h2><p data-snippet>${escapeHtml(c.decision.verdict)}</p><h3>${escapeHtml(ownHeading(pageKernel(page), "decision-when", "When"))}</h3>${renderList(c.decision.when)}<h3>${escapeHtml(ownHeading(pageKernel(page), "decision-not", "Skip"))}</h3>${renderList(c.decision.notWhen)}</section>`;
  const acceptance = `<section aria-labelledby="acceptance"><h2 id="acceptance">${escapeHtml(genreHeading("acceptance", page, c))}</h2>${renderList(c.acceptance)}</section>`;
  const stepsHtml = `<section aria-labelledby="steps"><h2 id="steps">${escapeHtml(genreHeading("steps", page, c))}</h2>${renderList(c.steps, true)}</section>`;
  const example = `<section aria-labelledby="example"><h2 id="example">${escapeHtml(genreHeading("example", page, c))}</h2><p>${escapeHtml(c.workedExample.note)}</p><h3>${escapeHtml(ownHeading(pageKernel(page), "example-in", c.workedExample.inputLabel))}</h3><pre><code>${escapeHtml(c.workedExample.input)}</code></pre><h3>${escapeHtml(ownHeading(pageKernel(page), "example-out", c.workedExample.outputLabel))}</h3><pre><code>${escapeHtml(c.workedExample.output)}</code></pre></section>`;
  const snippets = `<section aria-labelledby="snippets"><h2 id="snippets">${escapeHtml(genreHeading("snippets", page, c))}</h2><p>${escapeHtml(snippetLead(pageKernel(page)))}</p>` + c.snippets.map((s) => `<h3>${escapeHtml(ownHeading(pageKernel(page), "snippet", s.label))}</h3><pre><code>${escapeHtml(s.code)}</code></pre><p>${escapeHtml(s.caption)}</p>`).join("") + `</section>`;
  const matrix = `<section id="matrix" data-compat-matrix aria-labelledby="matrix-h"><h2 id="matrix-h">${escapeHtml(genreHeading("matrix", page, c))}</h2><p>${escapeHtml(comboMatrixLead(pageKernel(page)))}</p><table><thead><tr><th>Runtime</th><th>Pin</th></tr></thead><tbody>` + c.matrix.pins.map((row) => `<tr><td>${escapeHtml(row.runtime)}</td><td>${escapeHtml(row.pin)}</td></tr>`).join("") + `</tbody></table><p>${escapeHtml(matrixSplit(pageKernel(page)))}</p><table><thead><tr><th>Error</th><th>${escapeHtml(pageKernel(page).styleMicro)}</th><th>${escapeHtml(pageKernel(page).contextMicro)}</th></tr></thead><tbody>` + c.matrix.errors.map((row) => `<tr data-error-code="${escapeHtml(row.code)}"><td><code>${escapeHtml(row.code)}</code></td><td>${escapeHtml(row.fires)}</td><td>${escapeHtml(row.fix)}</td></tr>`).join("") + `</tbody></table></section>`;
  const branches = `<section id="branches" data-branch-tree aria-labelledby="branches-h"><h2 id="branches-h">${escapeHtml(genreHeading("branches", page, c))}</h2><ol>` + c.branches.map((b) => `<li data-branch="${escapeHtml(b.ifText.slice(0, 48))}"><strong>${escapeHtml(b.ifText)}</strong> ${escapeHtml(b.thenText)}</li>`).join("") + `</ol></section>`;
  const pitfalls = `<section aria-labelledby="pitfalls"><h2 id="pitfalls">${escapeHtml(genreHeading("pitfalls", page, c))}</h2>${renderList(c.pitfalls)}</section>`;
  const comparison = `<section aria-labelledby="compare"><h2 id="compare">${escapeHtml(genreHeading("comparison", page, c))}</h2><table><thead><tr><th>Approach</th><th>Strengths</th><th>Trade-offs</th></tr></thead><tbody>` + c.comparison.map((r) => `<tr><td>${escapeHtml(r.item)}</td><td>${escapeHtml(r.pros)}</td><td>${escapeHtml(r.cons)}</td></tr>`).join("") + `</tbody></table></section>`;
  const glossary = `<section aria-labelledby="glossary"><h2 id="glossary">${escapeHtml(genreHeading("glossary", page, c))}</h2><dl>` + c.glossary.map((g) => `<dt>${escapeHtml(g.term)}</dt><dd>${escapeHtml(g.definition)}</dd>`).join("") + `</dl></section>`;
  const faq = `<section aria-labelledby="faq"><h2 id="faq">${escapeHtml(genreHeading("faq", page, c))}</h2>` + c.faq.map((f) => `<h3>${escapeHtml(ownHeading(pageKernel(page), "faq-q", f.question))}</h3><p>${escapeHtml(f.answer)}</p>`).join("") + `</section>`;
  const artifactParas = c.artifact.paragraphs.filter(Boolean).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  const artifactList = c.artifact.list?.length ? renderList(c.artifact.list) : "";
  const artifact = `<section id="artifact" aria-labelledby="artifact-h"><h2 id="artifact-h">${escapeHtml(c.artifact.heading)}</h2>${artifactParas}${artifactList}</section>`;
  const guide = GUIDE_BY_TOOL[toolSlug];
  const related = `<section aria-labelledby="related"><h2 id="related">${escapeHtml(ownHeading(pageKernel(page), "related", "Related procedures"))}</h2><div class="links">` + c.related.map((r) => `<a href="/k/${escapeHtml(r.slug)}"${r.rel ? ` data-rel="${escapeHtml(r.rel)}"` : ""}>${escapeHtml(r.label)}</a>`).join("") + (guide ? `<a href="/guides/${escapeHtml(guide.slug)}">${escapeHtml(guide.title)}</a>` : "") + `<a href="/tools/${escapeHtml(toolSlug)}">Open the ${escapeHtml(toolName(page.tool))} tool</a><a href="/tools">All developer tools</a><a href="/guides">Developer guides hub</a><a href="/k">Browse all scenario guides</a><a href="/">DevSolve home</a></div></section>`;
  const footer = `<footer><p>DevSolve publishes free, privacy-first developer tools and guides. All processing runs locally in your browser.</p><div class="links"><a href="/docs">Docs</a><a href="/go/scraperapi-pricing" rel="nofollow sponsored">Pricing</a><a href="/about">About &amp; editorial standards</a><a href="/contact">Contact</a><a href="/legal/privacy">Privacy</a><a href="/legal/publisher-ethics">Publisher ethics</a></div><p class="meta">Last updated ${escapeHtml(CONTENT_UPDATED_AT.slice(0, 10))}. Canonical URL: <code>/k/${escapeHtml(page.slug)}</code></p><p class="meta">Monetization: own-product dataset sales and clearly labeled sponsored infrastructure links. Affiliate links use rel=&quot;nofollow sponsored&quot;.</p></footer>`;
  const sectionHtml = {
    takeaways,
    decision,
    acceptance,
    artifact,
    steps: stepsHtml,
    example,
    snippets,
    matrix,
    branches,
    pitfalls,
    comparison,
    glossary,
    faq
  };
  const splitSections = /* @__PURE__ */ new Map();
  const omit = c.plan.omit;
  for (const section of c.sections) {
    const bucket = ["constraint", "mechanics", "abort", "loop", "done", "teach", "why", "mistakes", "boundary", "verify", "privacy", "fails", "spike", "stop", "pr", "bar", "out", "contract", "port", "red", "invariant", "encode", "pitfalls", "overview"].includes(section.id) ? "archetype" : section.id;
    if (omit.has(section.id) || omit.has(bucket)) continue;
    const paras = section.paragraphs.filter(Boolean).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const list = section.list?.length ? renderList(section.list, Boolean(section.ordered)) : "";
    const html = `<section id="${escapeHtml(section.id)}" aria-labelledby="${escapeHtml(section.id)}-h"><h2 id="${escapeHtml(section.id)}-h">${escapeHtml(section.heading)}</h2>${paras}${list}</section>`;
    splitSections.set(bucket === "archetype" ? `archetype:${section.id}` : section.id, html);
  }
  const orderedParts = [];
  let archetypeFlushed = false;
  for (const id of c.plan.order) {
    if (id === "archetype") {
      const arch = [...splitSections.entries()].filter(([key]) => key.startsWith("archetype:"));
      for (const [, html2] of arch) orderedParts.push(html2);
      archetypeFlushed = true;
      continue;
    }
    if (id === "job" || id === "context" || id === "audience" || id === "practice") {
      const html2 = splitSections.get(id);
      if (html2) orderedParts.push(html2);
      continue;
    }
    const html = sectionHtml[id];
    if (html) orderedParts.push(html);
  }
  if (!archetypeFlushed && !c.plan.omit.has("archetype")) {
    for (const [key, html] of splitSections) {
      if (key.startsWith("archetype:")) orderedParts.push(html);
    }
  }
  const layoutSpan = 180;
  const stemIndex = Math.floor(page.index / layoutSpan);
  const layoutVariant = (stemIndex * 3 + page.index % layoutSpan) % 8;
  const callout = escapeHtml(uniqueTokens(c.entity.definition));
  const calloutBq = `<blockquote class="pull">${callout}</blockquote>`;
  const calloutFig = `<figure class="callout"><figcaption>${callout}</figcaption></figure>`;
  const afterIntro = layoutVariant === 1 ? calloutBq : layoutVariant === 4 ? calloutFig : "";
  const afterCta = layoutVariant === 7 ? calloutBq : "";
  const afterEntity = layoutVariant === 2 ? calloutBq : layoutVariant === 5 ? calloutFig : "";
  const afterParts = layoutVariant === 3 ? calloutBq : layoutVariant === 6 ? calloutFig : "";
  const body = `<body>${AD_HEADER_SLOT}<div class="wrap"><main>` + crumbs + `<h1>${escapeHtml(c.h1)}</h1><p class="meta">${escapeHtml(titleCase(page.audience))} \xB7 ${escapeHtml(clusterLabel)} \xB7 ${escapeHtml(CONTENT_UPDATED_AT.slice(0, 10))}</p>` + intro + afterIntro + toolCta + afterCta + entity + afterEntity + orderedParts.join("") + afterParts + related + `</main>` + renderRevenueAsides({
    toolName: toolName(page.tool),
    job: label(page.intent),
    audience: label(page.audience),
    index: page.index
  }) + `${footer}</div>${AD_FOOTER_SLOT}</body></html>`;
  return head + body;
}
__name(renderProgrammaticPage, "renderProgrammaticPage");

// ../src/lib/seo/eeatRules.ts
function parseJsonLdBlocks(html) {
  const blocks = [];
  for (const match2 of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(match2[1].replace(/\\u003c/g, "<"));
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        blocks.push(parsed);
      }
    } catch {
    }
  }
  return blocks;
}
__name(parseJsonLdBlocks, "parseJsonLdBlocks");
function jsonLdByType(blocks, type) {
  return blocks.find((block) => block["@type"] === type);
}
__name(jsonLdByType, "jsonLdByType");
function isValidIsoDate(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed);
}
__name(isValidIsoDate, "isValidIsoDate");
function validateEeat(html) {
  const issues = [];
  const blocks = parseJsonLdBlocks(html);
  const article = jsonLdByType(blocks, "TechArticle");
  if (!article) {
    issues.push("eeat: json-ld TechArticle missing");
    return { ok: false, issues };
  }
  const author = article.author;
  if (!author || typeof author.name !== "string" || !author.name.trim()) {
    issues.push("eeat: author missing or unnamed");
  } else if (typeof author.url !== "string" || !/^https?:\/\//.test(author.url)) {
    issues.push("eeat: author has no editorial URL");
  }
  const publisher = article.publisher;
  if (!publisher || typeof publisher.name !== "string" || !publisher.name.trim()) {
    issues.push("eeat: publisher missing or unnamed");
  } else {
    const logo = publisher.logo;
    if (!logo || typeof logo.url !== "string") {
      issues.push("eeat: publisher logo missing");
    }
    if (typeof publisher.url !== "string" || !/^https?:\/\//.test(publisher.url)) {
      issues.push("eeat: publisher has no URL");
    }
  }
  if (!isValidIsoDate(article.datePublished)) {
    issues.push("eeat: datePublished not valid ISO-8601");
  }
  if (!isValidIsoDate(article.dateModified)) {
    issues.push("eeat: dateModified not valid ISO-8601");
  }
  if (isValidIsoDate(article.datePublished) && isValidIsoDate(article.dateModified)) {
    if (Date.parse(article.dateModified) < Date.parse(article.datePublished)) {
      issues.push("eeat: dateModified predates datePublished");
    }
  }
  const mainEntity = article.mainEntityOfPage;
  if (!mainEntity || typeof mainEntity["@id"] !== "string") {
    issues.push("eeat: mainEntityOfPage missing");
  }
  const about = article.about;
  if (!Array.isArray(about) || about.length === 0) {
    issues.push("eeat: about graph empty");
  }
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  if (!/<p class="meta">/.test(main)) {
    issues.push("eeat: visible byline (p.meta) missing");
  }
  for (const href of ["/legal/privacy", "/legal/publisher-ethics", "/about"]) {
    if (!html.includes(`href="${href}"`)) {
      issues.push(`eeat: trust link ${href} missing`);
    }
  }
  if (!/Monetization:/.test(html) || !/rel="nofollow sponsored"/.test(html)) {
    issues.push("eeat: monetization/sponsored disclosure missing");
  }
  if (!/Last updated /.test(html)) {
    issues.push("eeat: last-updated stamp missing");
  }
  return { ok: issues.length === 0, issues };
}
__name(validateEeat, "validateEeat");

// _lib/qualityGate.ts
var TITLE_MIN = 30;
var MIN_WORDS = MIN_INDEXABLE_WORDS;
var MIN_H2 = 4;
var MIN_JSON_LD = 3;
var MIN_INTERNAL_LINKS = 14;
function decodeAttr(value) {
  return value.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}
__name(decodeAttr, "decodeAttr");
function countWords(html) {
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  const text = main.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<pre[\s\S]*?<\/pre>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/gi, " ");
  return (text.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
}
__name(countWords, "countWords");
function parseJsonLd(html) {
  const blocks = [];
  let invalid = 0;
  for (const match2 of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(match2[1].replace(/\\u003c/g, "<"));
      if (parsed && typeof parsed === "object") blocks.push(parsed);
      else invalid += 1;
    } catch {
      invalid += 1;
    }
  }
  return { blocks, invalid };
}
__name(parseJsonLd, "parseJsonLd");
function jsonLdByType2(blocks, type) {
  return blocks.find((block) => block["@type"] === type);
}
__name(jsonLdByType2, "jsonLdByType");
function edgeQualityGate(html, page) {
  const issues = [];
  if (/noindex/i.test(html)) issues.push("noindex");
  if (/noarchive/i.test(html)) issues.push("noarchive");
  if (/nosnippet/i.test(html) && !/max-snippet/i.test(html)) issues.push("nosnippet");
  const title2 = decodeAttr(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  if (title2.length < TITLE_MIN || title2.length > TITLE_MAX2) {
    issues.push(`title ${title2.length} chars (need ${TITLE_MIN}\u2013${TITLE_MAX2})`);
  }
  if (hasDuplicateContentTokens(title2) || uniqueTokens(title2) !== title2) {
    issues.push(`title fails uniqueTokens(): "${title2}"`);
  }
  const description = decodeAttr(html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1] ?? "");
  if (description.length < DESCRIPTION_MIN || description.length > DESCRIPTION_MAX) {
    issues.push(`description ${description.length} chars (need ${DESCRIPTION_MIN}\u2013${DESCRIPTION_MAX})`);
  }
  if (hasDuplicateContentTokens(description)) {
    issues.push("description fails uniqueTokens()");
  }
  if (metaEndsWithTrailingConjunction(description)) {
    issues.push("Meta ends with trailing conjunction");
  }
  const canonical2 = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1] ?? "";
  if (!canonical2.endsWith(`/k/${page.slug}`)) issues.push("canonical is not self");
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) issues.push(`h1 count ${h1Count}`);
  const h1 = decodeAttr((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "").replace(/<[^>]+>/g, " "));
  if (hasDuplicateContentTokens(h1) || uniqueTokens(h1) !== h1) {
    issues.push(`h1 fails uniqueTokens(): "${h1}"`);
  }
  if (h1 !== title2) {
    issues.push("H1 does not match Title exactly");
  }
  const h2 = (html.match(/<h2[\s>]/gi) || []).length;
  if (h2 < MIN_H2) issues.push(`h2 count ${h2}`);
  const { blocks, invalid } = parseJsonLd(html);
  if (blocks.length < MIN_JSON_LD) issues.push(`json-ld blocks ${blocks.length}`);
  if (invalid) issues.push(`invalid json-ld (${invalid})`);
  const article = jsonLdByType2(blocks, "TechArticle");
  const howTo = jsonLdByType2(blocks, "HowTo");
  const crumbs = jsonLdByType2(blocks, "BreadcrumbList");
  const itemList = jsonLdByType2(blocks, "ItemList");
  if (!article) issues.push("json-ld missing TechArticle");
  if (article && article.headline !== h1) issues.push("json-ld TechArticle.headline != h1");
  if (article && article.description !== description) issues.push("json-ld TechArticle.description != meta description");
  if (howTo && howTo.name !== h1) issues.push("json-ld HowTo.name != h1");
  if (howTo && howTo.description !== description) issues.push("json-ld HowTo.description != meta description");
  const crumbItems = Array.isArray(crumbs?.itemListElement) ? crumbs.itemListElement : [];
  const lastCrumb = crumbItems[crumbItems.length - 1];
  if (lastCrumb && lastCrumb.name !== title2) {
    issues.push("json-ld BreadcrumbList name != title");
  }
  for (const item of crumbItems) {
    if (typeof item.name === "string" && hasDuplicateContentTokens(item.name)) {
      issues.push(`json-ld breadcrumb repeats a token: "${item.name}"`);
    }
  }
  const listItems = Array.isArray(itemList?.itemListElement) ? itemList.itemListElement : [];
  const related = html.match(/<section[^>]*aria-labelledby="related"[\s\S]*?<\/section>/i)?.[0] ?? "";
  const relatedNames = [...related.matchAll(/<a href="\/k\/[^"]+"[^>]*>([\s\S]*?)<\/a>/gi)].map((match2) => decodeAttr(match2[1].replace(/<[^>]+>/g, " ")));
  for (const name of relatedNames) {
    if (hasDuplicateContentTokens(name)) issues.push(`internal /k/ anchor repeats a token: "${name}"`);
  }
  for (let i = 0; i < listItems.length; i += 1) {
    const name = listItems[i]?.name;
    if (typeof name !== "string") continue;
    if (hasDuplicateContentTokens(name)) issues.push(`json-ld ItemList name repeats a token: "${name}"`);
    if (relatedNames[i] && relatedNames[i] !== name) {
      issues.push(`json-ld ItemList name != related anchor at ${i + 1}`);
    }
  }
  const words = countWords(html);
  if (words < MIN_WORDS) issues.push(`thin content (${words} words)`);
  const kLinks = (html.match(/href="\/k\/[a-z0-9-]+"/g) || []).length;
  if (kLinks < MIN_INTERNAL_LINKS) issues.push(`internal /k/ links ${kLinks}`);
  if (!/data-snippet/i.test(html)) issues.push("missing data-snippet");
  if (!/data-entity/i.test(html)) issues.push("missing entity");
  if (!/application\/ld\+json/i.test(html)) issues.push("missing json-ld");
  if ((html.match(/data-error-code=/g) || []).length < 3) issues.push("compat matrix < 3 rows");
  if ((html.match(/data-rel="(?:next-task|observe|method|intent)"/g) || []).length < 4) {
    issues.push("missing semantic hops");
  }
  issues.push(...comboBankViolations());
  issues.push(...auditServedCopy(html, page));
  issues.push(...validateEeat(html).issues);
  return { ok: issues.length === 0, issues };
}
__name(edgeQualityGate, "edgeQualityGate");

// _lib/clusterHub.ts
var CLUSTER_HUB_PREFIX = "/g";
var SAMPLE = 48;
function clusterKeys() {
  return CLUSTERS.map(([cluster]) => cluster);
}
__name(clusterKeys, "clusterKeys");
function isClusterKey(value) {
  return clusterKeys().includes(value);
}
__name(isClusterKey, "isClusterKey");
function bounds(cluster) {
  let start = -1;
  let end = -1;
  for (let i = 0; i < PAIRS.length; i += 1) {
    if (PAIRS[i]?.[0] !== cluster) continue;
    if (start < 0) start = i * PER_PAIR;
    end = Math.min((i + 1) * PER_PAIR, CORPUS_SIZE);
  }
  if (start < 0) return { start: 0, end: 0 };
  return { start, end };
}
__name(bounds, "bounds");
function samplePages(cluster) {
  const { start, end } = bounds(cluster);
  const span = Math.max(0, end - start);
  if (span <= 0) return [];
  const out = [];
  const n = Math.min(SAMPLE, span);
  for (let i = 0; i < n; i += 1) {
    const index = start + Math.floor(i * span / n);
    const page = pageForIndex(index);
    if (page) out.push(page);
  }
  return out;
}
__name(samplePages, "samplePages");
function renderClusterHub(cluster, origin) {
  if (!isClusterKey(cluster)) return void 0;
  const pages = samplePages(cluster);
  const { start, end } = bounds(cluster);
  const label2 = title(cluster);
  const canonical2 = `${origin}${CLUSTER_HUB_PREFIX}/${cluster}`;
  const siblings = clusterKeys().filter((key) => key !== cluster).map((key) => `<a href="${CLUSTER_HUB_PREFIX}/${escapeHtml(key)}">${escapeHtml(title(key))}</a>`).join(" \xB7 ");
  const items = pages.map((page, i) => {
    const identity = buildIdentity(page);
    return `<li><a href="/k/${escapeHtml(page.slug)}">${i + 1}. ${escapeHtml(identity.title)}</a></li>`;
  }).join("");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: uniqueTokens(`${label2} workflow index`),
    numberOfItems: pages.length,
    itemListElement: pages.map((page, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${origin}/k/${page.slug}`,
      name: buildIdentity(page).title
    }))
  }).replace(/</g, "\\u003c");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(uniqueTokens(`${label2} workflow index`))}</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${escapeHtml(canonical2)}"><script type="application/ld+json">${jsonLd}<\/script></head><body><nav><a href="/">Home</a> / <a href="/k">Guides</a> / ${escapeHtml(label2)}</nav><h1>${escapeHtml(uniqueTokens(`${label2} workflows`))}</h1><p>Entry points into the ${escapeHtml(label2)} slice of the ${CORPUS_SIZE.toLocaleString("en-US")}-URL corpus (ordinals ${start.toLocaleString("en-US")}\u2013${Math.max(0, end - 1).toLocaleString("en-US")}). This page is a directory. The linked guides are the indexable documents.</p><p>Other clusters: ${siblings}</p><ol>${items}</ol></body></html>`;
}
__name(renderClusterHub, "renderClusterHub");

// _lib/quarantineSeeds.ts
var MANIFEST_COMPLETE = true;
var MANIFEST_CONTENT_VERSION = "20260826n";
var MANIFEST_CORPUS_SIZE = 2e7;
var QUARANTINE_IDS = [];

// _lib/indexableManifest.ts
var quarantine = new Set(QUARANTINE_IDS);
function manifestIsLive() {
  return MANIFEST_COMPLETE && MANIFEST_CONTENT_VERSION === CONTENT_VERSION && MANIFEST_CORPUS_SIZE === CORPUS_SIZE;
}
__name(manifestIsLive, "manifestIsLive");
function isManifestIndexable(index) {
  if (!Number.isInteger(index) || index < 0 || index >= CORPUS_SIZE) return false;
  if (!manifestIsLive()) return true;
  return !quarantine.has(index);
}
__name(isManifestIndexable, "isManifestIndexable");

// [[path]].ts
function edgeCache() {
  return globalThis.caches?.default;
}
__name(edgeCache, "edgeCache");
var STREAM_CHUNK_SIZE = 250;
var LAST_MODIFIED_HTTP = new Date(CONTENT_UPDATED_AT).toUTCString();
function sitemapIndexLastmod() {
  const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const contentDay = CONTENT_UPDATED_AT.slice(0, 10);
  return `${day > contentDay ? day : contentDay}T00:00:00.000Z`;
}
__name(sitemapIndexLastmod, "sitemapIndexLastmod");
function contentHeaders(type, cache = "public, max-age=300, s-maxage=604800, stale-while-revalidate=86400") {
  const headers = new Headers({
    "content-type": type,
    "cache-control": cache,
    "cdn-cache-control": cache,
    "cloudflare-cdn-cache-control": cache,
    "x-content-type-options": "nosniff"
  });
  return headers;
}
__name(contentHeaders, "contentHeaders");
function permanentRedirect(location) {
  const headers = contentHeaders("text/plain; charset=utf-8", "public, max-age=3600, s-maxage=2592000");
  headers.set("location", location);
  return new Response(null, { status: 301, headers });
}
__name(permanentRedirect, "permanentRedirect");
function resolveOrigin(requestUrl) {
  const requestOrigin = new URL(requestUrl).origin;
  if (/\.pages\.dev$/i.test(requestOrigin) || /localhost|127\.0\.0\.1/i.test(requestOrigin)) {
    return "https://devsolvev2.com";
  }
  return requestOrigin || "https://devsolvev2.com";
}
__name(resolveOrigin, "resolveOrigin");
function pageResponse(page, origin) {
  if (!isManifestIndexable(page.index)) return notFound();
  const html = renderProgrammaticPage(page, origin);
  const gate = edgeQualityGate(html, page);
  if (!gate.ok) {
    return notFound();
  }
  const headers = contentHeaders(
    "text/html; charset=utf-8",
    "public, max-age=300, s-maxage=2592000, stale-while-revalidate=604800"
  );
  headers.set("last-modified", LAST_MODIFIED_HTTP);
  headers.set("etag", `"${stableHash(`${page.slug}:${CONTENT_UPDATED_AT}`).toString(16)}"`);
  return new Response(html, { headers });
}
__name(pageResponse, "pageResponse");
function sitemapIndexResponse(origin) {
  const lastmod = sitemapIndexLastmod();
  const entries = Array.from({ length: SITEMAP_PUBLIC_CHUNKS }, (_, i) => `<sitemap><loc>${origin}/sitemaps/sitemap-${i + 1}.xml</loc><lastmod>${lastmod}</lastmod></sitemap>`).join("");
  const headers = contentHeaders("application/xml; charset=utf-8", "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`, { headers });
}
__name(sitemapIndexResponse, "sitemapIndexResponse");
function sitemapResponse(part, origin) {
  const first = (part - 1) * URLS_PER_SITEMAP;
  const end = Math.min(first + URLS_PER_SITEMAP, SITEMAP_PUBLIC_LIMIT);
  const encoder = new TextEncoder();
  let cursor = first;
  const changefreq = first < 2e5 ? "daily" : first < 5e5 ? "weekly" : "monthly";
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
    },
    pull(controller) {
      let xml = "";
      for (let count = 0; cursor < end && count < STREAM_CHUNK_SIZE; cursor += 1, count += 1) {
        const page = pageForIndex(cursor);
        if (page && isManifestIndexable(page.index)) {
          xml += `<url><loc>${origin}/k/${page.slug}</loc><lastmod>${CONTENT_UPDATED_AT}</lastmod><changefreq>${changefreq}</changefreq></url>`;
        }
      }
      if (xml) controller.enqueue(encoder.encode(xml));
      if (cursor >= end) {
        controller.enqueue(encoder.encode("</urlset>"));
        controller.close();
      }
    }
  });
  const headers = contentHeaders("application/xml; charset=utf-8", "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400");
  return new Response(stream, { headers });
}
__name(sitemapResponse, "sitemapResponse");
function notFound() {
  return new Response("Not Found", { status: 404, headers: contentHeaders("text/plain; charset=utf-8", "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800") });
}
__name(notFound, "notFound");
function gone() {
  return new Response("Gone", { status: 410, headers: contentHeaders("text/plain; charset=utf-8", "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800") });
}
__name(gone, "gone");
function buildResponse(pathname, origin) {
  if (pathname === "/sitemap.xml") return sitemapIndexResponse(origin);
  const sitemapMatch = pathname.match(/^\/sitemaps\/sitemap-(\d+)\.xml$/);
  if (sitemapMatch) {
    const part = Number(sitemapMatch[1]);
    return part >= 1 && part <= SITEMAP_PUBLIC_CHUNKS ? sitemapResponse(part, origin) : notFound();
  }
  const clusterMatch = pathname.match(/^\/g\/([a-z]+)$/);
  if (clusterMatch) {
    const html = renderClusterHub(clusterMatch[1], origin);
    if (!html) return notFound();
    const headers = contentHeaders(
      "text/html; charset=utf-8",
      "public, max-age=300, s-maxage=2592000, stale-while-revalidate=604800"
    );
    return new Response(html, { headers });
  }
  const match2 = pathname.match(/^\/k\/([a-z0-9-]+)$/);
  if (match2) {
    const slug = match2[1];
    if (slug.length > 120 || !/^[a-z0-9](?:[a-z0-9-]{0,118}[a-z0-9])?$/.test(slug)) {
      return gone();
    }
    const resolution = resolveSlugRequest(slug);
    if (resolution.kind === "canonical") return pageResponse(resolution.page, origin);
    if (resolution.kind === "redirect") return permanentRedirect(`${origin}/k/${resolution.slug}`);
    return notFound();
  }
  return void 0;
}
__name(buildResponse, "buildResponse");
var onRequest = /* @__PURE__ */ __name(async (context) => {
  const { request } = context;
  const url = new URL(request.url);
  const { pathname } = url;
  const managed = pathname === "/sitemap.xml" || pathname.startsWith("/sitemaps/") || pathname.startsWith("/k/") || pathname.startsWith("/g/");
  if (!managed) return context.next();
  const cache = request.method === "GET" ? edgeCache() : void 0;
  if (url.search) {
    const origin = resolveOrigin(request.url);
    const redirKey = new Request(`${url.origin}${pathname}?__redir=1&__v=${CONTENT_VERSION}`, { method: "GET" });
    if (cache) {
      const hit = await cache.match(redirKey).catch(() => void 0);
      if (hit) return hit;
    }
    const response2 = permanentRedirect(`${origin}${pathname}`);
    if (cache) {
      try {
        context.waitUntil(cache.put(redirKey, response2.clone()));
      } catch {
      }
    }
    return response2;
  }
  const dayKey = pathname.startsWith("/sitemap") || pathname === "/sitemap.xml" ? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) : "";
  const cacheKey = new Request(`${url.origin}${pathname}?__v=${CONTENT_VERSION}${dayKey ? `&__d=${dayKey}` : ""}`, { method: "GET" });
  if (cache) {
    const hit = await cache.match(cacheKey).catch(() => void 0);
    if (hit) return hit;
  }
  const response = buildResponse(pathname, resolveOrigin(request.url)) ?? await context.next();
  if (cache && (response.status === 200 || response.status === 301 || response.status === 404)) {
    try {
      context.waitUntil(cache.put(cacheKey, response.clone()));
    } catch {
    }
  }
  return response;
}, "onRequest");

// _middleware.ts
var HTMLMinifyTransformStream = class {
  constructor() {
    this.buffer = "";
    this.KEEP = 128;
  }
  static {
    __name(this, "HTMLMinifyTransformStream");
  }
  transform(chunk, controller) {
    this.buffer += chunk;
    let processable = "";
    if (this.buffer.length > this.KEEP) {
      const cut = this.buffer.length - this.KEEP;
      processable = this.buffer.slice(0, cut);
      this.buffer = this.buffer.slice(cut);
    }
    if (processable) {
      controller.enqueue(minifyHTML(processable));
    }
  }
  flush(controller) {
    if (this.buffer) {
      controller.enqueue(minifyHTML(this.buffer));
      this.buffer = "";
    }
  }
};
function minifyHTML(html) {
  return html.replace(/<!--(?!<!\[)[\s\S]*?-->/g, "").replace(/[\n\r\t]/g, " ").replace(/\s{2,}/g, " ").replace(/>\s+</g, "><");
}
__name(minifyHTML, "minifyHTML");
var onRequest2 = /* @__PURE__ */ __name(async (context) => {
  const { request } = context;
  const url = new URL(request.url);
  const pathname = url.pathname.toLowerCase();
  if (url.hostname === "devsolvev2.pages.dev" || url.hostname.endsWith(".devsolvev2.pages.dev")) {
    return new Response("Forbidden", {
      status: 403,
      headers: { "Content-Type": "text/plain" }
    });
  }
  const ua = request.headers.get("user-agent") || "";
  if (/bingbot|msnbot|adidxbot/i.test(ua)) {
    return new Response("Forbidden \u2014 Bing crawling disabled by site policy", { status: 403 });
  }
  if (request.method !== "GET") {
    return fetch(request);
  }
  let response = await fetch(request);
  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  const setCookie = response.headers.get("set-cookie");
  const cacheStatus = response.headers.get("cf-cache-status") || "UNKNOWN";
  if (cacheStatus === "BYPASS" && setCookie) {
    console.warn(`[CACHE BYPASS] URL: ${url.pathname} | Sebebi: Set-Cookie mevcut`);
  }
  if (pathname === "/robots.txt") {
    const headers = new Headers(response.headers);
    headers.delete("set-cookie");
    headers.set("cache-control", "public, max-age=86400, stale-while-revalidate=604800");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
  if (contentType.includes("text/html") && response.body) {
    const headers = new Headers(response.headers);
    headers.delete("set-cookie");
    headers.set("cache-control", "public, max-age=31536000, stale-while-revalidate=86400");
    const minifiedStream = response.body.pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream(new HTMLMinifyTransformStream())).pipeThrough(new TextEncoderStream());
    return new Response(minifiedStream, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
  return response;
}, "onRequest");

// ../.wrangler/tmp/pages-tcYmlB/functionsRoutes-0.02338673295945115.mjs
var routes = [
  {
    routePath: "/:path*",
    mountPath: "/",
    method: "",
    middlewares: [],
    modules: [onRequest]
  },
  {
    routePath: "/",
    mountPath: "/",
    method: "",
    middlewares: [onRequest2],
    modules: []
  }
];

// ../../../../node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../../../../node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};
