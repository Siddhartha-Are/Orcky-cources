import { writeFileSync } from "node:fs";

const project = process.env.SUPABASE_URL?.trim() ?? "";
const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";
if (!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(project)
    || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) {
  throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in repository Actions variables. Use only the public sb_publishable_ key.");
}
writeFileSync(new URL("../dist/config.js", import.meta.url),
  "window.ORCKY_CONFIG = " + JSON.stringify({url: project.replace(/\/$/, ""), key}) + ";\n");
