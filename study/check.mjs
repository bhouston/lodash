import { readFileSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const negative = process.argv.includes("--negative");
const explore = process.argv.includes("--explore");
const dir = mkdtempSync(join(tmpdir(), "study-"));
const start = performance.now();
let passed = 0;
function run(command, args) {
  const child = spawnSync(command, args, { cwd: dir, encoding: "utf8", timeout: 30000 });
  if (child.error) throw child.error;
  return { code: child.status, log: child.stdout + child.stderr };
}

const numbers = ['typeof value === "number"', 'typeof other === "number"'];
const array = ["array instanceof Array"];
const cases = {
  identity: ["r === value"],
  isNull: ["r === (value === null)"],
  isNil: ["r === (value === null || value === undefined)"],
  isUndefined: ["r === (value === undefined)"],
  isObjectLike: ['r === (typeof value === "object" && value !== null)'],
  isObject: [
    'r === (value !== null && (typeof value === "object" || typeof value === "function"))',
  ],
  eq: ["r === (value === other)"],
  defaultTo: ["r === ((value === null || value === undefined) ? defaultValue : value)"],
  _baseGt: ["r === !(value <= other)", numbers],
  _baseLt: ["r === !(value >= other)", numbers],
  _baseClamp: [
    "lower <= r && r <= upper",
    [
      'typeof number === "number"',
      'typeof lower === "number"',
      'typeof upper === "number"',
      "lower <= upper",
    ],
  ],
  head: ["r === (array.length === 0 ? undefined : array[0])", array],
  last: ["r === (array.length === 0 ? undefined : array[array.length - 1])", array],
  _strictIndexOf: [
    "r === -1 || (fromIndex <= r && r < array.length && array[r] === value)",
    [...array, "Number.isInteger(fromIndex)", "fromIndex >= 0"],
  ],
  _strictLastIndexOf: [
    "-1 <= r && r <= fromIndex",
    [...array, "Number.isInteger(fromIndex)", "fromIndex >= 0", "fromIndex < array.length"],
  ],
  stubFalse: ["r === false"],
  stubTrue: ["r === true"],
  stubString: ['r === ""'],
  stubArray: ["r.length === 0"],
  noop: ["r === undefined"],
};
const adapted = process.argv.includes("--adapted");
const accepted = adapted
  ? ["isNil", "isObjectLike", "isObject", "defaultTo"]
  : [
      "head",
      "identity",
      "isNull",
      "isUndefined",
      "eq",
      "_baseGt",
      "_baseLt",
      "stubTrue",
      "stubFalse",
      "stubString",
      "stubArray",
    ];
const verified = /info: verified \w+: .*\br\b/;
const rejected = /error: incorrect/;
function check(name, post, pre = []) {
  const source = readFileSync(name + ".js", "utf8");
  let fn = source.match(/^function [^\n]+\{[\s\S]*?^\}/m)?.[0];
  if (!fn) throw Error(name);
  if (adapted) {
    // Ordinary JS values only. Explicit nullish checks exclude document.all.
    fn = fn
      .replace("value == null", "(value === null || value === undefined)")
      .replace("array == null", "(array === null || array === undefined)")
      .replace("value != null", "(value !== null && value !== undefined)")
      .replaceAll("== 'object'", "=== 'object'")
      .replaceAll("== 'function'", "=== 'function'")
      .replace("var type", "const type")
      .replace("var length", "const length");
    if (name === "_baseClamp") {
      const brace = fn.indexOf("{");
      fn =
        fn.slice(0, brace + 1) +
        "\n  let current = number;" +
        fn.slice(brace + 1).replace(/\bnumber\b/g, "current");
    }
  }
  const specs = [...pre.map((p) => "requires(" + p + ");"), "ensures(r => " + post + ");"];
  writeFileSync(join(dir, name + ".js"), fn.replace("{", "{\n" + specs.join("\n") + "\n"));
  return run("esverify", ["-f", "simple", name + ".js"]);
}

try {
  for (const [name, [post, pre]] of Object.entries(cases)) {
    if (
      adapted &&
      !["isNil", "isObjectLike", "isObject", "defaultTo", "last", "_baseClamp"].includes(name)
    )
      continue;
    if (!explore && !accepted.includes(name)) continue;
    const { code, log } = check(name, negative ? "false" : post, pre);
    const ok = negative ? code === 1 && rejected.test(log) : code === 0 && verified.test(log);
    console.log(name, ok ? (negative ? "rejected" : "verified") : "unconfirmed");
    if (ok) passed++;
    if (!ok || process.env.VERBOSE) console.log(log);
  }
  console.log(passed, "confirmed in", ((performance.now() - start) / 1000).toFixed(3), "s");
  if (!explore && (!passed || passed !== accepted.length)) process.exitCode = 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
