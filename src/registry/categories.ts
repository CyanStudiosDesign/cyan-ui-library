import { metaComponentCategories } from "./_generated/meta-categories";

export const componentCategories = metaComponentCategories;

export type ComponentCategory = keyof typeof componentCategories;

export function getComponentCategory(slug: string): ComponentCategory | undefined {
  return (Object.entries(componentCategories) as [
    ComponentCategory,
    readonly string[],
  ][]).find(([, slugs]) => slugs.includes(slug))?.[0];
}
