import type { ComponentDoc } from "@/registry/types";

const importCode = 'import { OnThisPage } from "@/components/ui/on-this-page";';
const exampleCode = `const sections = [
  { id: "overview", title: "Overview" },
  { id: "materials", title: "Materials" },
];

<OnThisPage sections={sections} />
<section id="overview" className="scroll-mt-24">Project overview</section>
<section id="materials" className="scroll-mt-24">Materials and finishes</section>`;

export const onThisPageDoc: ComponentDoc = {
  slug: "on-this-page",
  title: "On This Page",
  description: "A section navigator with springy markers that follow the article as you scroll.",
  installation: { manual: ["Copy src/components/ui/on-this-page and use Cyan’s theme tokens."] },
  usage: { importCode, exampleCode },
  examples: [{
    id: "reading-room",
    title: "Reading room project",
    description: "Scroll the sample article or jump to a section from the rail.",
    previewKey: "on-this-page-default",
    code: exampleCode,
  }],
  props: [
    { name: "sections", type: "readonly PageSection[]", description: "Ordered list of section IDs and titles. Match each ID to an element in the article." },
    { name: "title", type: "string", defaultValue: '"On this page"', description: "Heading and accessible name of the navigation." },
    { name: "scrollRootId", type: "string", description: "ID of a dedicated scroll container, when the article scrolls inside a panel." },
    { name: "offset", type: "number", defaultValue: "88", description: "Top inset in pixels for deciding when a section is active." },
    { name: "showNumbers", type: "boolean", defaultValue: "true", description: "Show a section number beside each label." },
    { name: "lineWidth", type: "number", defaultValue: "32", description: "Length of the selected line in pixels. Hovered and nearby lines use a portion of that width." },
    { name: "updateHash", type: "boolean", defaultValue: "true", description: "Write the clicked section to the URL hash. Disable it for an embedded demo." },
    { name: "className", type: "string", description: "Classes applied to the navigation element." },
  ],
};
