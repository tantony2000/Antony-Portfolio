import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const preview =
  process.argv.includes("--static") ||
  (process.env.SITES_MANAGED_LINUX_CONTAINER === "1" &&
    !process.env.VERCEL &&
    !process.argv.includes("--server"));

const build = spawnSync(
  process.execPath,
  [require.resolve("next/dist/bin/next"), "build", "--webpack"],
  {
    stdio: "inherit",
    env: { ...process.env, PORTFOLIO_STATIC: preview ? "1" : "0" },
  },
);
if (build.error) throw build.error;
process.exitCode = build.status ?? 1;
