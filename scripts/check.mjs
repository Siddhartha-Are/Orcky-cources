import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const curriculum = runInNewContext(read("dist/curriculum.js") + "\n;courses");
const sql = read("supabase/schema.sql");

for (const [course, data] of Object.entries(curriculum)) {
  assert.ok(sql.includes("('" + course + "', " + data.lessons.length + ")"),
    course + " lesson count in schema.sql must match the curriculum");
}

for (const path of ["dist/app.js", "dist/curriculum.js", "dist/account.js"]) {
  execFileSync(process.execPath, ["--check", path], { stdio: "inherit" });
}
execFileSync(process.execPath, ["--input-type=module", "--check"], {
  input: read("dist/python-worker.js"), stdio: ["pipe", "inherit", "inherit"]
});

for (const file of ["styles.css", "curriculum.js", "account.js", "app.js"]) {
  assert.ok(existsSync(new URL("../dist/" + file, import.meta.url)));
  assert.ok(read("dist/index.html").includes('"' + file + '"'));
}

assert.ok(sql.includes("and is_admin"));
assert.ok(sql.includes("where user_id = auth.uid()"));
for (const fn of ["orcky_account", "orcky_set_completion", "orcky_progress_report"]) {
  assert.ok(sql.includes("revoke all on function public." + fn));
  assert.ok(sql.includes("grant execute on function public." + fn));
}

const account = { email: "learner@example.test", user_id: "test-user", is_admin: false, completed: ["python/0"] };
const calls = [];
const mock = {
  auth: {
    getSession: async () => ({ data: { session: { user: { id: "test-user" } } }, error: null }),
    signInWithPassword: async ({ password }) => ({ error: password !== "test-password" }),
    signOut: async () => ({ error: null }),
  },
  async rpc(name, args) {
    calls.push([name, args]);
    if (name === "orcky_account") return { data: account, error: null };
    if (name === "orcky_progress_report") return { data: null, error: { code: "42501" } };
    return { data: null, error: null };
  }
};
const session = runInNewContext(read("dist/account.js") + "\n;accountSession", {
  window: { ORCKY_CONFIG: { url: "test", key: "test" }, supabase: { createClient: () => mock } }
});

assert.equal((await session.restore()).email, account.email);
await assert.rejects(() => session.signIn(account.email, "incorrect"), /Could not sign in/);
assert.equal((await session.signIn(account.email, "test-password")).is_admin, false);
await session.setCompleted("git", 0, true);
assert.equal(calls.at(-1)[1].p_complete, true);
await assert.rejects(() => session.loadReport(), /admin access/);
await session.signOut();
assert.equal(session.profile, null);
console.log("Application syntax, curriculum counts, and account client checks passed.");
