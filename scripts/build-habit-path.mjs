#!/usr/bin/env node
/**
 * Build phantoms187/habit for the portfolio /habit path.
 * Requires VITE_CLERK_PUBLISHABLE_KEY. Uses same-origin /api/v1 and /__clerk.
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const habitRef = process.env.HABIT_REF || "main";
const habitRepo = process.env.HABIT_REPO || "https://github.com/phantoms187/habit.git";
const outDir = process.env.HABIT_OUT_DIR || "habit";
const publishableKey = process.env.VITE_CLERK_PUBLISHABLE_KEY?.trim();

if (!publishableKey) {
  console.error("Set VITE_CLERK_PUBLISHABLE_KEY before building the /habit bundle.");
  process.exit(1);
}

const work = join(tmpdir(), `habit-path-build-${Date.now()}`);
mkdirSync(work, { recursive: true });
execSync(`git clone --depth 1 --branch ${habitRef} ${habitRepo} src`, {
  cwd: work,
  stdio: "inherit",
});

const frontend = join(work, "src", "frontend");
const vitePath = join(frontend, "vite.config.js");
let vite = readFileSync(vitePath, "utf8");
if (!vite.includes("base:")) {
  vite = vite.replace(
    "export default defineConfig({\n  plugins: [react()],",
    'export default defineConfig({\n  base: "/habit/",\n  plugins: [react()],'
  );
  writeFileSync(vitePath, vite);
}

const replacements = [
  ["src/App.jsx", "<BrowserRouter>", '<BrowserRouter basename="/habit">'],
  ["src/main.jsx", 'afterSignOutUrl="/"', 'afterSignOutUrl="/habit"'],
  ["src/main.jsx", 'signInUrl="/sign-in"', 'signInUrl="/habit/sign-in"'],
  ["src/main.jsx", 'signUpUrl="/sign-up"', 'signUpUrl="/habit/sign-up"'],
  ["src/components/SignInPage/SignInPage.jsx", 'path="/sign-in"', 'path="/habit/sign-in"'],
  ["src/components/SignInPage/SignInPage.jsx", 'signUpUrl="/sign-up"', 'signUpUrl="/habit/sign-up"'],
  ["src/components/SignInPage/SignInPage.jsx", 'forceRedirectUrl="/dashboard"', 'forceRedirectUrl="/habit/dashboard"'],
  ["src/components/SignInPage/SignInPage.jsx", 'fallbackRedirectUrl="/dashboard"', 'fallbackRedirectUrl="/habit/dashboard"'],
  ["src/components/SignUpPage/SignUpPage.jsx", 'path="/sign-up"', 'path="/habit/sign-up"'],
  ["src/components/SignUpPage/SignUpPage.jsx", 'signInUrl="/sign-in"', 'signInUrl="/habit/sign-in"'],
  ["src/components/SignUpPage/SignUpPage.jsx", 'forceRedirectUrl="/dashboard"', 'forceRedirectUrl="/habit/dashboard"'],
  ["src/components/SignUpPage/SignUpPage.jsx", 'fallbackRedirectUrl="/dashboard"', 'fallbackRedirectUrl="/habit/dashboard"'],
];

for (const [rel, from, to] of replacements) {
  const file = join(frontend, rel);
  const text = readFileSync(file, "utf8");
  if (!text.includes(from)) {
    console.error(`Expected ${from} in ${rel}`);
    process.exit(1);
  }
  writeFileSync(file, text.replaceAll(from, to));
}

execSync("npm ci", { cwd: frontend, stdio: "inherit" });
execSync("npm run build", {
  cwd: frontend,
  stdio: "inherit",
  env: {
    ...process.env,
    VERCEL: "1",
    VITE_API_BASE: "/api/v1",
    VITE_CLERK_PROXY_URL: "/__clerk",
    VITE_CLERK_PUBLISHABLE_KEY: publishableKey,
  },
});

const dist = join(frontend, "dist");
if (!existsSync(join(dist, "index.html"))) {
  console.error("Habit build did not produce dist/index.html");
  process.exit(1);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(dist, outDir, { recursive: true });
rmSync(work, { recursive: true, force: true });
console.log(`Wrote path-prefixed Habit build to ${outDir}`);
