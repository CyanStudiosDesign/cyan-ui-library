# On This Page

An in-page navigator that highlights the current section with springy markers.

## Installation

Copy `src/components/ui/on-this-page` and use Cyan's theme tokens.

## Import

```tsx
import { OnThisPage } from "@/components/ui/on-this-page";
```

## Usage

```tsx
const sections = [
  { id: "overview", title: "Overview" },
  { id: "materials", title: "Materials" },
];

<OnThisPage sections={sections} />
<section id="overview" className="scroll-mt-24">Project overview</section>
<section id="materials" className="scroll-mt-24">Materials and finishes</section>
```

## API

Set `sections` to the ordered list of IDs and labels. Set `scrollRootId`
to the ID of a dedicated scrolling panel and `offset` to its top inset.
`showNumbers` and `updateHash` both default to true. `title` sets the
heading and accessible name, and `className` styles the navigation.
`lineWidth` sets the selected line length in pixels and defaults to `32`.

## Accessibility

The section links work with Tab and Enter. The active link uses
`aria-current="location"`, and reduced motion removes the spring transitions
and smooth scrolling.

## Dependencies

React, CSS modules, and Cyan theme tokens.

## Examples

The docs playground pairs the rail with a scrollable sample article.
