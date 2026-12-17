import * as fs from "node:fs";
import * as path from "node:path";

// The README is terse for a reason; this entry says why, in one line.
const entry: string =
  'It says "works on my machine" because my machine has seen things, installed things, and agreed to take the secret to its grave.';

const checks: Array<[string, (s: string) => boolean]> = [
  ["non-empty", (s) => s.trim().length > 0],
  ["at most 280 characters", (s) => s.length <= 280],
  ["single line", (s) => !/[\r\n]/.test(s)],
  ["printable ASCII only", (s) => [...s].every((c) => c.charCodeAt(0) >= 0x20 && c.charCodeAt(0) <= 0x7e)],
  ["ends with a period", (s) => s.endsWith(".")],
  ["quotes the README phrase", (s) => s.includes('"works on my machine"')],
  ["mentions the secret", (s) => s.includes("secret")],
  ["no placeholder text", (s) => !/TODO|FIXME|lorem ipsum/i.test(s)],
  ["no trailing whitespace", (s) => s === s.trimEnd()],
  // The quoted README phrase needs exactly one matched pair of double
  // quotes, and the escalating list needs its commas to stay readable.
  ["exactly one pair of double quotes", (s) => (s.match(/"/g) ?? []).length === 2],
  ["at least two commas for the list", (s) => (s.match(/,/g) ?? []).length >= 2],
  ["no double spaces", (s) => !s.includes("  ")],
  ["capitalised first letter", (s) => /^[A-Z]/.test(s)],
  // The confession escalates in order: witnessed, then installed, then
  // sworn to secrecy — the grave has to be the last stop.
  ["escalation stays in order", (s) =>
    s.indexOf("seen things") < s.indexOf("installed things") &&
    s.indexOf("installed things") < s.indexOf("grave")],
  ["machine named twice, no more", (s) => (s.match(/machine/g) ?? []).length === 2],
];

function run(): void {
  for (const [label, ok] of checks) {
    if (!ok(entry)) throw new Error(`validation failed: ${label}`);
  }

  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir === undefined || dir === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR environment variable is required");
  }

  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  const contents = `${entry}\n`;
  fs.writeFileSync(target, contents, { encoding: "utf8" });

  const verified = fs.readFileSync(target, { encoding: "utf8" });
  if (verified !== contents) {
    throw new Error("entry.txt verification failed: content differs after write");
  }

  process.stdout.write(contents);
}

run();
