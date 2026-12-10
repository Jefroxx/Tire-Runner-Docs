// Builds the team website from approved vault folders only.
//   node .website/publish.mjs            check and build
//   node .website/publish.mjs --check    check only
//   node .website/publish.mjs --serve    check, build and open on http://localhost:8080 (this PC only)
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const site = path.dirname(fileURLToPath(import.meta.url));
const vault = path.dirname(site);
// Staged outside the repository: Quartz silently skips anything git ignores.
const staging = fs.mkdtempSync(path.join(os.tmpdir(), "studio-docs-"));
process.on("exit", () => fs.rmSync(staging, { recursive: true, force: true }));
const out = path.join(site, "public");
const { projects } = JSON.parse(fs.readFileSync(path.join(site, "publish.json"), "utf8"));
const TYPES = new Set([".md", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"]);

// The allowlist: the studio home page and each listed project's Docs folder. Nothing else.
const sources = [
  [path.join(vault, "00 - Studio Site"), ""],
  ...projects.map((p) => {
    if (/[\\/]|^\./.test(p)) throw new Error(`bad project name in publish.json: ${p}`);
    return [path.join(vault, "03 - Projects", p, "Docs"), p];
  }),
];

const staged = new Map(); // site-relative path -> text (markdown only)
const problems = [];
function copy(dir, to) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    const from = path.join(dir, e.name);
    const rel = path.posix.join(to, e.name);
    if (e.isSymbolicLink()) problems.push(`${rel}: links are not published`);
    else if (e.isDirectory()) copy(from, rel);
    else if (TYPES.has(path.extname(e.name).toLowerCase())) {
      let data = fs.readFileSync(from);
      if (rel.endsWith(".md")) {
        let text = data.toString("utf8");
        const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
        if (/^publish:\s*false\s*$/m.test(front)) continue;
        const date = front.match(/^last_updated:\s*"?(\d{4}-\d{2}-\d{2})/m)?.[1];
        if (date) text = text.replace(/^---\r?\n/, `---\nmodified: ${date}\n`);
        staged.set(rel, text);
        data = text;
      } else staged.set(rel, null);
      fs.mkdirSync(path.dirname(path.join(staging, rel)), { recursive: true });
      fs.writeFileSync(path.join(staging, rel), data);
    }
  }
}
for (const [dir, to] of sources) copy(dir, to);

const SECRETS = [
  [/[A-Za-z]:\\Users\\|\/home\/\w+\/|\/Users\/\w+\//, "a path on someone's computer"],
  [/gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}/, "an access key"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----|_\|WARNING:-DO-NOT-SHARE/, "a private key or Roblox cookie"],
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "an email address"],
];
const names = new Set([...staged.keys()].map((f) => path.posix.basename(f, ".md").toLowerCase()));
for (const [file, text] of staged) {
  if (text === null) continue;
  for (const [re, what] of SECRETS) if (re.test(text)) problems.push(`${file}: contains ${what}`);
  const prose = text.replace(/```[\s\S]*?```|`[^`\n]*`/g, "");
  for (const [, target] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^([a-z]+:|#)/i.test(target)) continue;
    const to = path.posix.normalize(path.posix.join(path.posix.dirname(file), decodeURIComponent(target.split("#")[0])));
    if (!staged.has(to)) problems.push(`${file}: broken or unpublished link -> ${target}`);
  }
  for (const [, target] of prose.matchAll(/\[\[([^\]|#]+)/g))
    if (!names.has(path.posix.basename(target.replace(/\\$/, "")).toLowerCase())) problems.push(`${file}: broken or unpublished link -> [[${target}]]`);
}
if (problems.length) {
  console.error(`NOT BUILT. ${problems.length} problem(s):\n  ` + problems.join("\n  "));
  process.exit(1);
}
console.log(`${staged.size} files approved for publishing.`);
if (process.argv.includes("--check")) process.exit(0);

if (!fs.existsSync(path.join(site, ".quartz", "plugins", "index.ts")))
  execFileSync("npm run install-plugins", { cwd: site, stdio: "inherit", shell: true });
fs.rmSync(out, { recursive: true, force: true });
execFileSync(process.execPath, [path.join(site, "quartz", "bootstrap-cli.mjs"), "build", "--directory", staging], { cwd: site, stdio: "inherit" });

// Quartz reports success even if it silently skips files, so count the pages.
const pages = fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html")).length;
const expected = [...staged.keys()].filter((f) => f.endsWith(".md")).length;
if (pages < expected) {
  console.error(`BUILD INCOMPLETE: ${expected} pages expected, ${pages} produced.`);
  process.exit(1);
}

if (process.argv.includes("--serve")) {
  const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon" };
  const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
  http.createServer((req, res) => {
    let url;
    try { url = decodeURIComponent(new URL(req.url, "http://localhost").pathname); } catch { url = "/404"; }
    const base = path.join(out, path.normalize(url));
    const file = base.startsWith(out) && [base, base + ".html", path.join(base, "index.html")].find(isFile);
    if (file && file === path.join(base, "index.html") && !url.endsWith("/")) return res.writeHead(301, { location: new URL(req.url, "http://localhost").pathname + "/" }).end();
    const send = file || path.join(out, "404.html");
    res.writeHead(file ? 200 : 404, { "content-type": mime[path.extname(send)] ?? "application/octet-stream", "cache-control": "no-store" });
    res.end(fs.readFileSync(send));
  }).listen(8080, "127.0.0.1", () => console.log("Open http://localhost:8080  (Ctrl+C to stop; rerun to pick up edits)"));
}
