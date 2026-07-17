import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const mapRoots = [
  path.join(projectRoot, ".next/server"),
  path.join(projectRoot, ".next/dev/server"),
];

function walk(dir, output = []) {
  if (!fs.existsSync(dir)) {
    return output;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(fullPath, output);
      continue;
    }

    if (fullPath.endsWith(".map")) {
      output.push(fullPath);
    }
  }

  return output;
}

function normalizeSourcePath(sourcePath) {
  const normalized = decodeURIComponent(sourcePath);

  if (normalized.startsWith("../../../../src/")) {
    return normalized.slice("../../../../".length);
  }

  if (normalized.startsWith("../../../src/")) {
    return normalized.slice("../../../".length);
  }

  if (normalized.startsWith("../../src/")) {
    return normalized.slice("../../".length);
  }

  if (normalized.startsWith("src/")) {
    return normalized;
  }

  if (normalized.startsWith("../../../../messages/")) {
    return normalized
      .slice("../../../../".length)
      .replace(".[json].cjs/turbopack:///messages/", "");
  }

  if (normalized.startsWith("../../../messages/")) {
    return normalized
      .slice("../../../".length)
      .replace(".[json].cjs/turbopack:///messages/", "");
  }

  if (normalized.startsWith("messages/")) {
    return normalized.replace(".[json].cjs/turbopack:///messages/", "");
  }

  return null;
}

function shouldRestore(filePath) {
  if (!filePath) {
    return false;
  }

  if (filePath.includes("__nextjs-internal-proxy.mjs")) {
    return false;
  }

  if (filePath.includes("favicon.ico")) {
    return false;
  }

  if (filePath.endsWith(".module.css [app-rsc] (css module)")) {
    return false;
  }

  if (filePath.endsWith(".js") && filePath.includes("src/app/plum")) {
    return false;
  }

  return true;
}

const recoveredSources = new Map();

for (const root of mapRoots) {
  for (const mapPath of walk(root)) {
    let payload;

    try {
      payload = JSON.parse(fs.readFileSync(mapPath, "utf8"));
    } catch {
      continue;
    }

    if (!Array.isArray(payload.sources) || !Array.isArray(payload.sourcesContent)) {
      continue;
    }

    payload.sources.forEach((sourcePath, index) => {
      const outputPath = normalizeSourcePath(sourcePath);
      const sourceContent = payload.sourcesContent[index];

      if (!shouldRestore(outputPath) || typeof sourceContent !== "string") {
        return;
      }

      const current = recoveredSources.get(outputPath);

      // Prefer the longest variant because some maps carry truncated stubs.
      if (!current || current.length < sourceContent.length) {
        recoveredSources.set(outputPath, sourceContent);
      }
    });
  }
}

const written = [];

for (const [relativePath, content] of [...recoveredSources.entries()].sort()) {
  const targetPath = path.join(projectRoot, relativePath);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content);
  written.push(relativePath);
}

console.log(`Restored ${written.length} frontend files from Next.js source maps.`);
for (const file of written) {
  console.log(file);
}
