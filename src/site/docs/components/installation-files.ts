import fs from "node:fs";
import path from "node:path";
import {
  componentDependencies,
  createComponentInstallationPlan,
  type RegistryComponentName,
} from "@/registry/dependencies";

export interface InstallationFile {
  path: string;
  code: string;
  language: string;
}

export interface InstallationData {
  files: InstallationFile[];
  packages: string[];
}

function getLanguage(filePath: string): string {
  if (filePath.endsWith(".css")) return "css";
  if (filePath.endsWith(".tsx")) return "tsx";
  if (filePath.endsWith(".ts")) return "ts";
  return "text";
}

export function getInstallationData(slug: string): InstallationData {
  if (!(slug in componentDependencies)) {
    return { files: [], packages: [] };
  }

  const plan = createComponentInstallationPlan(slug as RegistryComponentName);
  const candidatePaths = [
    ...plan.sourceFiles,
    ...plan.utilitySourceFiles,
    "src/app/globals.css",
  ];

  const root = process.cwd();
  const seen = new Set<string>();
  const files: InstallationFile[] = [];

  for (const relPath of candidatePaths) {
    if (seen.has(relPath)) continue;
    seen.add(relPath);

    const fullPath = path.join(root, relPath);
    if (!fs.existsSync(fullPath)) continue;

    files.push({
      path: relPath,
      code: fs.readFileSync(fullPath, "utf8"),
      language: getLanguage(relPath),
    });
  }

  return {
    files,
    packages: plan.packages,
  };
}
