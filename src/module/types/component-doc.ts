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

export interface ComponentDoc {
  slug: string;
  title: string;
  description: string;
  installation: {
    command: string;
    manual?: string[];
  };
  usage: {
    importCode: string;
    exampleCode: string;
  };
  examples: ComponentExample[];
  props: ComponentProp[];
}
