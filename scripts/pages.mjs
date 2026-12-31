// Compila la versión estática y, con --push, la publica en la rama gh-pages de origin.
import { execSync } from "node:child_process";
import { rmSync, writeFileSync } from "node:fs";

const get = (cmd) => execSync(cmd, { encoding: "utf8" }).trim();
const origin = get("git remote get-url origin");
const repo = origin.replace(/\.git$/, "").split("/").pop();

rmSync("out", { recursive: true, force: true });
execSync("npx next build", {
  stdio: "inherit",
  env: { ...process.env, PAGES_BASE_PATH: `/${repo}` },
});
writeFileSync("out/.nojekyll", ""); // sin esto Pages ignora la carpeta _next

if (process.argv.includes("--push")) {
  const name = get("git config user.name");
  const email = get("git config user.email");
  const sha = get("git rev-parse --short HEAD");
  const git = (args) => execSync(`git ${args}`, { cwd: "out", stdio: "inherit" });
  git("init -q -b gh-pages");
  git("add -A");
  git(`-c user.name="${name}" -c user.email="${email}" commit -q -m "Publicar ${sha}"`);
  // gh-pages solo contiene archivos generados: se reemplaza en cada publicación
  git(`-c credential.helper= -c credential.helper="!gh auth git-credential" push -f ${origin} gh-pages`);
  rmSync("out/.git", { recursive: true, force: true });
}
