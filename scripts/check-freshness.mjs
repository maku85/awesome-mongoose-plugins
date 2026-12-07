// Checks every plugin in README.md against the CONTRIBUTING.md inclusion criteria.
// Usage: SEMVER_PATH=<path to semver> GITHUB_TOKEN=<token> node scripts/check-freshness.mjs [--self-test]
// Prints a Markdown report. Exit codes: 0 = all good, 3 = problems found, other = the check itself failed.
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";

const semver = createRequire(import.meta.url)(
  process.env.SEMVER_PATH || "semver",
);
const MAX_AGE_YEARS = 3;
const GRACE_MONTHS = 3;

// Plugins must support the latest Mongoose major; for GRACE_MONTHS after a new
// major ships, supporting the previous one is still accepted.
export function requiredMajor({
  latestMajor,
  majorReleasedAt,
  now = new Date(),
}) {
  const graceEnd = new Date(majorReleasedAt);
  graceEnd.setMonth(graceEnd.getMonth() + GRACE_MONTHS);
  return now < graceEnd ? latestMajor - 1 : latestMajor;
}

// stable: entry from scripts/stable.json; it waives the release-age rule only for the Mongoose major it was verified with.
export function findProblems({
  npm,
  repo,
  mongooseMajor,
  stable,
  now = new Date(),
}) {
  const problems = [];
  if (!npm) return ["Package not found on npm"];
  const latest = npm["dist-tags"]?.latest;
  const version = npm.versions?.[latest] ?? {};
  if (version.deprecated)
    problems.push(`Deprecated on npm: ${version.deprecated}`);
  const released = new Date(npm.time?.[latest]);
  const cutoff = new Date(now);
  cutoff.setFullYear(cutoff.getFullYear() - MAX_AGE_YEARS);
  if (released < cutoff && stable?.verifiedWithMongoose !== mongooseMajor)
    problems.push(
      `Last npm release ${latest} is from ${npm.time[latest].slice(0, 10)}` +
        (stable
          ? ` (stable exception verified with Mongoose ${stable.verifiedWithMongoose} has expired: re-verify with Mongoose ${mongooseMajor})`
          : ""),
    );
  const range =
    version.peerDependencies?.mongoose ?? version.dependencies?.mongoose;
  if (range && !safeIntersects(range, `^${mongooseMajor}.0.0`)) {
    problems.push(
      `Mongoose range \`${range}\` excludes Mongoose ${mongooseMajor}`,
    );
  }
  if (repo === null) problems.push("GitHub repository not found");
  else if (repo?.archived) problems.push("GitHub repository is archived");
  return problems;
}

function safeIntersects(range, target) {
  try {
    return semver.intersects(range, target);
  } catch {
    return false;
  }
}

if (process.argv.includes("--self-test")) {
  const now = new Date("2026-12-01");
  const npm = (time, mongoose, extra = {}) => ({
    "dist-tags": { latest: "1.0.0" },
    time: { "1.0.0": time },
    versions: {
      "1.0.0": { peerDependencies: mongoose && { mongoose }, ...extra },
    },
  });
  assert.deepEqual(
    findProblems({
      npm: npm("2026-01-01", ">=8"),
      repo: {},
      mongooseMajor: 9,
      now,
    }),
    [],
  );
  assert.deepEqual(
    findProblems({ npm: npm("2026-01-01"), repo: {}, mongooseMajor: 9, now }),
    [],
  );
  assert.match(
    findProblems({
      npm: npm("2022-01-01", ">=8"),
      repo: {},
      mongooseMajor: 9,
      now,
    })[0],
    /Last npm release/,
  );
  assert.match(
    findProblems({
      npm: npm("2026-01-01", ">=7 <9"),
      repo: {},
      mongooseMajor: 9,
      now,
    })[0],
    /excludes Mongoose 9/,
  );
  assert.match(
    findProblems({
      npm: npm("2026-01-01", ">=8", { deprecated: "use x" }),
      repo: {},
      mongooseMajor: 9,
      now,
    })[0],
    /Deprecated/,
  );
  assert.deepEqual(
    findProblems({
      npm: npm("2026-01-01", ">=8"),
      repo: { archived: true },
      mongooseMajor: 9,
      now,
    }),
    ["GitHub repository is archived"],
  );
  assert.deepEqual(
    findProblems({ npm: undefined, repo: {}, mongooseMajor: 9, now }),
    ["Package not found on npm"],
  );
  const old = npm("2022-01-01", "*");
  assert.deepEqual(
    findProblems({
      npm: old,
      repo: {},
      mongooseMajor: 9,
      stable: { verifiedWithMongoose: 9 },
      now,
    }),
    [],
  );
  assert.match(
    findProblems({
      npm: old,
      repo: {},
      mongooseMajor: 10,
      stable: { verifiedWithMongoose: 9 },
      now,
    })[0],
    /has expired: re-verify with Mongoose 10/,
  );
  assert.deepEqual(
    findProblems({
      npm: old,
      repo: { archived: true },
      mongooseMajor: 9,
      stable: { verifiedWithMongoose: 9 },
      now,
    }),
    ["GitHub repository is archived"],
  );
  const majorReleasedAt = "2025-11-21";
  assert.equal(
    requiredMajor({
      latestMajor: 9,
      majorReleasedAt,
      now: new Date("2025-12-15"),
    }),
    8,
  );
  assert.equal(
    requiredMajor({
      latestMajor: 9,
      majorReleasedAt,
      now: new Date("2026-03-01"),
    }),
    9,
  );
  console.log("self-test passed");
  process.exit(0);
}

const readme = fs.readFileSync(
  new URL("../README.md", import.meta.url),
  "utf8",
);
// Plugin entries are list items linking to GitHub; Built-in Alternatives link to mongoosejs.com.
const entries = [
  ...readme.matchAll(
    /^- \[([^\]]+)\]\(https:\/\/github\.com\/([^/)]+\/[^/)#]+)[^)]*\) - /gm,
  ),
].map(([, name, repo]) => ({ name, repo }));
const docLinks = [
  ...readme.matchAll(/\]\((https:\/\/mongoosejs\.com\/[^)]+)\)/g),
].map((m) => m[1]);

const stableList = JSON.parse(
  fs.readFileSync(new URL("./stable.json", import.meta.url), "utf8"),
);

const ghHeaders = { accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN)
  ghHeaders.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function getJson(url, headers) {
  const res = await fetch(url, { headers });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.json();
}

const mongoosePkg = await getJson("https://registry.npmjs.org/mongoose");
const latestMajor = semver.major(mongoosePkg["dist-tags"].latest);
const mongooseMajor = requiredMajor({
  latestMajor,
  majorReleasedAt: mongoosePkg.time[`${latestMajor}.0.0`],
});
const report = [];
for (const { name, repo } of entries) {
  const [npm, repoInfo] = await Promise.all([
    getJson(`https://registry.npmjs.org/${name.replace("/", "%2f")}`),
    getJson(`https://api.github.com/repos/${repo}`, ghHeaders),
  ]);
  const problems = findProblems({
    npm: npm ?? undefined,
    repo: repoInfo,
    mongooseMajor,
    stable: stableList[name],
  });
  if (problems.length)
    report.push(`- **${name}** (${repo}): ${problems.join("; ")}`);
}
for (const url of docLinks) {
  const res = await fetch(url, { method: "HEAD" });
  if (!res.ok)
    report.push(`- Broken documentation link: ${url} (HTTP ${res.status})`);
}

console.log(
  `Checked ${entries.length} plugins against Mongoose ${mongooseMajor}.\n`,
);
console.log(report.length ? report.join("\n") : "No problems found.");
process.exit(report.length ? 3 : 0);
