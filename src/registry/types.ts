export type PlaygroundControl =
  | {
      type: "boolean";
      name: string;
      label: string;
      defaultValue: boolean;
      when?: (values: Record<string, string>) => boolean;
    }
  | {
      type: "select";
      name: string;
      label: string;
      defaultValue: string;
      options: readonly (readonly [value: string, label: string])[];
      when?: (values: Record<string, string>) => boolean;
    }
  | {
      type: "range";
      name: string;
      label: string;
      defaultValue: number;
      min: number;
      max: number;
      step: number;
      when?: (values: Record<string, string>) => boolean;
    }
  | {
      type: "color";
      name: string;
      label: string;
      defaultValue: string;
      when?: (values: Record<string, string>) => boolean;
    }
  | {
      type: "text";
      name: string;
      label: string;
      defaultValue: string;
      when?: (values: Record<string, string>) => boolean;
    };

export interface PlaygroundConfig {
  description?: string;
  controls: readonly PlaygroundControl[];
  code: (values: Record<string, string>, importCode: string) => string;
}

export interface ComponentExample {
  id: string;
  title: string;
  description?: string;
  previewKey: string;
  code: string;
}

export interface ComponentProp {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface CompositionNode {
  name: string;
  children?: CompositionNode[];
}

export type ComponentGridSpan = "1x1" | "1x2" | "1x3" | "2x1" | "2x2";

export interface ComponentDoc {
  slug: string;
  title: string;
  isNew?: boolean;
  gridSpan?: ComponentGridSpan;
  description: string;
  installation: {
    command?: string;
    manual?: string[];
  };
  usage: {
    importCode: string;
    exampleCode: string;
  };
  composition?: CompositionNode;
  examples: ComponentExample[];
  props: ComponentProp[];
}

export type MetaCategory =
  | "blocks"
  | "fluid"
  | "inputs"
  | "navigation"
  | "feedback"
  | "layout"
  | "display"
  | "text"
  | "animate"
  | "effect"
  | "charts";

export interface ComponentMetaExample {
  id: string;
  title: string;
  description?: string;
  /** Export name inside the sibling `*.demo.tsx` file (e.g. "CoreVariants") */
  demo: string;
  code: string;
}

export interface ComponentMeta {
  slug: string;
  title: string;
  category: MetaCategory;
  isNew?: boolean;
  gridSpan?: ComponentGridSpan;
  description: string;
  installation?: {
    command?: string;
    manual?: string[];
  };
  dependencies?: {
    packages?: readonly string[];
    peerDependencies?: readonly string[];
    providers?: readonly string[];
  };
  usage: {
    importCode: string;
    exampleCode: string;
  };
  composition?: CompositionNode;
  playground?: PlaygroundConfig;
  examples: ComponentMetaExample[];
  props: ComponentProp[];
}
