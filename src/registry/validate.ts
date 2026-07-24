import { componentCategories } from "./categories";
import { componentDocs } from "./components";
import {
  componentDependencies,
  type RegistryComponentName,
} from "./dependencies";
import { previewMap } from "./previews";

export function getRegistryValidationIssues(): string[] {
  const issues: string[] = [];
  const categorizedSlugs = new Set<string>(
    Object.values(componentCategories).flat(),
  );

  for (const doc of componentDocs) {
    if (!(doc.slug in componentDependencies)) {
      issues.push(`Missing dependency metadata for "${doc.slug}".`);
    }

    if (!categorizedSlugs.has(doc.slug)) {
      issues.push(`Missing category metadata for "${doc.slug}".`);
    }

    for (const example of doc.examples) {
      if (!(example.previewKey in previewMap)) {
        issues.push(
          `Missing preview "${example.previewKey}" used by "${doc.slug}".`,
        );
      }
    }
  }

  for (const [name, metadata] of Object.entries(componentDependencies)) {
    for (const dependency of [
      ...metadata.components,
      ...metadata.providers,
    ]) {
      if (!(dependency in componentDependencies)) {
        issues.push(
          `Unknown dependency "${dependency}" referenced by "${name}".`,
        );
      }

      if (dependency === name) {
        issues.push(`Component "${name}" cannot depend on itself.`);
      }
    }
  }

  for (const name of Object.keys(componentDependencies)) {
    detectDependencyCycle(name as RegistryComponentName, [], issues);
  }

  return [...new Set(issues)];
}

function detectDependencyCycle(
  name: RegistryComponentName,
  ancestors: RegistryComponentName[],
  issues: string[],
) {
  if (ancestors.includes(name)) {
    issues.push(
      `Dependency cycle detected: ${[...ancestors, name].join(" -> ")}.`,
    );
    return;
  }

  const metadata = componentDependencies[name];
  const dependencies: string[] = [
    ...metadata.components,
    ...metadata.providers,
  ];

  for (const dependency of dependencies) {
    if (dependency in componentDependencies) {
      detectDependencyCycle(
        dependency as RegistryComponentName,
        [...ancestors, name],
        issues,
      );
    }
  }
}
