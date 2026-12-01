import { existsSync, statSync } from "node:fs";
import { resolve as resolvePath } from "node:path";
import { pathToFileURL } from "node:url";

export async function resolve(specifier, context, nextResolve) {
  if (!specifier.startsWith("@/")) return nextResolve(specifier, context);
  const path = resolvePath(process.cwd(), specifier.slice(2));
  const file = [`${path}.ts`, `${path}.tsx`, `${path}.js`, `${path}/index.ts`, path].find(
    (candidate) => existsSync(candidate) && statSync(candidate).isFile(),
  );
  if (!file) throw new Error(`Cannot resolve test alias: ${specifier}`);
  return nextResolve(pathToFileURL(file).href, context);
}
