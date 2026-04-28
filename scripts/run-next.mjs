#!/usr/bin/env node

import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

// Next's native SWC binary is blocked in this environment, so we point Next
// at the WASM build that was installed alongside the project dependencies.
const env = {
  ...process.env,
  HOME: projectRoot,
  XDG_CACHE_HOME: path.join(projectRoot, ".cache"),
  NEXT_TEST_WASM: "1",
  NEXT_TEST_WASM_DIR: path.join(
    projectRoot,
    "node_modules/.pnpm/@next+swc-wasm-nodejs@15.5.15/node_modules/@next/swc-wasm-nodejs"
  )
};

const args = process.argv.slice(2);
const [command = "dev", ...rest] = args;

const child = spawn(
  process.execPath,
  [path.join(projectRoot, "node_modules/next/dist/bin/next"), command, ...rest],
  {
    cwd: projectRoot,
    env,
    stdio: "inherit"
  }
);

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
