# Code Block

## Installation

`npm install prism-react-renderer lucide-react`

## Import

`import { CodeBlock } from "@/components/blocks/code-block";`

## Usage

`<CodeBlock language="python" code={code} startLine={219} />`

## API

`code`, `language`, `variants`, `onLanguageChange`, `filename`, `startLine`, `showLineNumbers`, `highlightedLines`, `addedLines`, `removedLines`, `indentGuides`, `className`.

Highlighted, added and removed line numbers are the displayed numbers.

## Accessibility

The code area is focusable for keyboard scrolling, copying is announced, and added or removed lines are labelled.

## Dependencies

`prism-react-renderer`, `lucide-react`, `@/lib/cn`, `@/components/ui/select`.

## Examples

`<CodeBlock code={code} removedLines={[2]} addedLines={[3]} />`
