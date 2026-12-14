/**
 * Quick stats: auth users + listing counts (not page views).
 * Usage: node scripts/stats.mjs
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

function loadEnvLocal() {
  const path = resolve(root, ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Missing Supabase env in .env.local");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const tables = ["wants", "offers", "trends", "contact_requests"];

const { data: usersData, error: usersError } = await supabase.auth.admin.listUsers({
  page: 1,
  perPage: 1000,
});

if (usersError) {
  console.error("auth.users:", usersError.message);
  process.exit(1);
}

const users = usersData.users ?? [];
const realUsers = users.filter((u) => !u.email?.includes("seed") && u.email);

console.log("=== JastipJP usage stats (Supabase) ===");
console.log(`Registered users (total): ${users.length}`);
console.log(`Registered users (non-seed): ${realUsers.length}`);

if (realUsers.length > 0) {
  const recent = [...realUsers]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);
  console.log("\nRecent signups:");
  for (const u of recent) {
    const day = u.created_at?.slice(0, 10) ?? "?";
    console.log(`  - ${day}  ${u.email ?? u.id}`);
  }
}

for (const table of tables) {
  const { count, error } = await supabase
    .from(table)
    .select("*", { count: "exact", head: true });
  if (error) {
    console.log(`${table}: (error: ${error.message})`);
    continue;
  }
  const { count: seedCount } = await supabase
    .from(table)
    .select("*", { count: "exact", head: true })
    .eq("is_seed", true);
  const real = (count ?? 0) - (seedCount ?? 0);
  console.log(`${table}: ${count ?? 0} total (${real} non-seed)`);
}

console.log("\nNote: Page views are only in Vercel Analytics dashboard.");
