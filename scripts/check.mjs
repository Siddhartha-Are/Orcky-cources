import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const assets = ["app.js", "curriculum.js", "index.html", "python-worker.js", "styles.css"];
assert.deepEqual(readdirSync(new URL("../dist", import.meta.url)).sort(), assets,
  "Only the five public app files should be deployed");

for (const asset of ["app.js", "curriculum.js"]) {
  execFileSync(process.execPath, ["--check", "dist/" + asset], { stdio: "inherit" });
}
execFileSync(process.execPath, ["--input-type=module", "--check"], {
  input: read("dist/python-worker.js"), stdio: ["pipe", "inherit", "inherit"]
});
const html = read("dist/index.html");
for (const asset of ["styles.css", "curriculum.js", "app.js"]) assert.ok(html.includes('"' + asset + '"'));

const courses = runInNewContext(read("dist/curriculum.js") + "\n;courses");
for (const key of ["python", "git"]) assert.ok(courses[key].lessons.length > 0);
console.log("Static assets, JavaScript syntax, and course content passed.");
