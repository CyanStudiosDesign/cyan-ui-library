import { metaComponentDependencies } from "./_generated/meta-dependencies";

export type RegistryDependencyMetadata = {
  sourceFiles: readonly string[];
  components: readonly string[];
  providers: readonly string[];
  utilities: readonly (
    | "cn"
    | "motion"
    | "glassLight"
    | "glassMaterial"
    | "liquidEmerge"
    | "liquidGlass"
    | "wavyMotion"
    | "soundEngine"
    | "animate"
    | "feel"
  )[];
  packages: readonly string[];
  peerDependencies: readonly string[];
};

export const utilitySourceFiles = {
  cn: ["src/lib/cn.ts"],
  animate: ["src/lib/animate.tsx"],
  feel: ["src/lib/feel.ts"],
  soundEngine: ["src/lib/sound-engine.ts"],
  glassLight: ["src/lib/glass-light.ts", "src/lib/GlassLight.module.css"],
  glassMaterial: [
    "src/lib/GlassEffects.module.css",
    "src/lib/glass-optics.tsx",
    "src/lib/glass-tempo.ts",
  ],
  liquidEmerge: ["src/lib/liquid-emerge.ts"],
  liquidGlass: [
    "src/lib/liquid-glass/index.ts",
    "src/lib/liquid-glass/presets.ts",
    "src/lib/liquid-glass/fluid-surface.tsx",
    "src/lib/liquid-glass/glass-layer.tsx",
    "src/lib/liquid-glass/glass-surface.tsx",
    "src/lib/liquid-glass/glass-adapt.ts",
    "src/lib/liquid-glass/engine.ts",
    "src/lib/liquid-glass/dom-snapshot.ts",
    "src/lib/liquid-glass/LICENSE",
    "src/lib/liquid-glass/THIRD_PARTY_NOTICES.md",
  ],
  wavyMotion: [
    "src/motion/wavy.ts",
    "src/motion/useWavyMotion.ts",
    "src/motion/WavyMergeGroup.tsx",
  ],
  motion: [
    "src/motion/index.ts",
    "src/motion/types.ts",
    "src/motion/useInView.ts",
    "src/motion/useMotionTrigger.ts",
    "src/motion/utils.ts",
  ],
} as const;

export const componentDependencies = {
  "sidebar-provider": {
    sourceFiles: [
      "src/components/providers/sidebar/SidebarProvider.tsx",
      "src/components/providers/sidebar/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "theme-provider": {
    sourceFiles: [
      "src/components/providers/theme/ThemeProvider.tsx",
      "src/components/providers/theme/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react"],
  },
  "sound-provider": {
    sourceFiles: [
      "src/components/providers/sound/SoundProvider.tsx",
      "src/components/providers/sound/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["soundEngine"],
    packages: [],
    peerDependencies: ["react"],
  },
  ...metaComponentDependencies,
} as const satisfies Record<string, RegistryDependencyMetadata>;

export type RegistryComponentName = keyof typeof componentDependencies;

export type ComponentInstallationPlan = {
  components: RegistryComponentName[];
  sourceFiles: string[];
  utilitySourceFiles: string[];
  packages: string[];
  peerDependencies: string[];
};

export function getComponentDependencies(
  name: RegistryComponentName
): RegistryDependencyMetadata {
  return componentDependencies[name];
}

export function resolveComponentDependencies(
  name: RegistryComponentName
): RegistryComponentName[] {
  const resolved: RegistryComponentName[] = [];
  const visited = new Set<RegistryComponentName>();

  function visit(current: RegistryComponentName) {
    if (visited.has(current)) return;
    visited.add(current);

    const metadata = componentDependencies[current];
    for (const dependency of [...metadata.components, ...metadata.providers]) {
      if (dependency in componentDependencies) {
        visit(dependency as RegistryComponentName);
      }
    }

    resolved.push(current);
  }

  visit(name);
  return resolved;
}

export function createComponentInstallationPlan(
  name: RegistryComponentName
): ComponentInstallationPlan {
  const components = resolveComponentDependencies(name);
  const sourceFiles = new Set<string>();
  const utilities = new Set<keyof typeof utilitySourceFiles>();
  const packages = new Set<string>();
  const peerDependencies = new Set<string>();

  for (const component of components) {
    const metadata = componentDependencies[component];

    metadata.sourceFiles.forEach((file) => sourceFiles.add(file));
    metadata.utilities.forEach((utility) => utilities.add(utility));
    metadata.packages.forEach((dependency) => packages.add(dependency));
    metadata.peerDependencies.forEach((dependency) =>
      peerDependencies.add(dependency)
    );
  }

  return {
    components,
    sourceFiles: [...sourceFiles],
    utilitySourceFiles: [...utilities].flatMap(
      (utility) => utilitySourceFiles[utility]
    ),
    packages: [...packages].sort(),
    peerDependencies: [...peerDependencies].sort(),
  };
}
