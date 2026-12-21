# Prompt: Build a Cyan UI component from a React Bits reference

Copy this prompt and fill in the brackets:

> Build **[component name]** for Cyan UI. Here’s the React Bits reference: **[link or pasted code]**. Open the link if I provide one and inspect the demo and API. I want **[describe the interactions, appearance, and animation to preserve]**. The public API should include **[props, defaults, and examples]**.
>
> Use React Bits as a behavior and visual reference. Write an original TypeScript implementation that fits this repository. Use React, browser APIs, CSS, and existing Cyan components or motion helpers such as `SplitText` when they fit. Add no npm packages. Use Cyan’s `src/app/globals.css` tokens for color, typography, and radius. Keep the component reusable outside Next.js and support keyboard input, reduced motion, and disabled states where applicable.
>
> Ship the complete component and its docs: add the source, named exports and prop types, and a component README under `src/components`; add the documentation record, category, and dependencies under `src/registry`; and register live previews with matching code samples. Use the shared component docs page so the component appears in the sidebar and explorer. Include installation, import, usage, examples, and a prop table. Show a `cyan add` command only when the CLI can install the component and its dependencies. Otherwise, give exact manual copy paths.
>
> Add a Customize panel with the shared `ComponentPlayground` and `usePlaygroundSettings`. Register it in `src/site/docs/components/playgrounds.ts` and list only the props you want people to edit in the component's `controls` array. Use Cyan's own Input, Select, Switch, and Slider controls as appropriate. Keep the live preview, code snippet, URL, and Reset behavior in sync.
>
> Run registry validation, type checking, and linting for the touched files. Exercise the docs preview in a browser when available, including the primary interaction, keyboard behavior, and a narrow viewport. Report the docs route, key API decisions, and any checks you could not run.
