# Carousel

A responsive and reusable carousel component built with Embla Carousel.  
It supports smooth horizontal scrolling, responsive layouts, custom navigation buttons, and fully customizable card content.

---

# Installation

Install the required dependencies:

```bash
npm install embla-carousel-react lucide-react
```

or

```bash
yarn add embla-carousel-react lucide-react
```

or

```bash
pnpm add embla-carousel-react lucide-react
```

---

# Import

```tsx
import Carousel from "@/components/blocks/carousel/Carousel";
```

---

# Basic Usage

```tsx
import Carousel from "@/components/blocks/carousel/Carousel";

const data = [
  {
    name: "Wireless Headphones",
    img: "/images/headphone.png",
    content: "Premium sound quality with active noise cancellation.",
    buttonText: "Buy Now",
  },
  {
    name: "Gaming Mouse",
    img: "/images/mouse.png",
    content: "Ergonomic gaming mouse with RGB lighting.",
    buttonText: "Explore",
  },
];

export default function Example() {
  return <Carousel data={data} />;
}
```

---

# Data Structure

Each carousel item follows this structure:

```tsx
{
  name: string;
  img: string;
  content: string;
  buttonText?: string;
  onButtonClick?: () => void;
}
```

---

# Responsive Layout

The carousel automatically adjusts slides per view:

| Screen Size | Slides Visible |
|---|---|
| Mobile | 1 Slide |
| Tablet | 2 Slides |
| Desktop | 3 Slides |

Implemented using:

```tsx
flex-[0_0_100%]
md:flex-[0_0_50%]
lg:flex-[0_0_33.3333%]
```

---

# Components

---

## Carousel

Main wrapper component responsible for:

- Embla carousel initialization
- Slide rendering
- Navigation controls
- Responsive layout handling

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| data | CarouselItemData[] | Required | Array of carousel items |

---

## CarouselCard

Reusable card container component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| children | ReactNode | Required | Card content |
| className | string | undefined | Custom styling classes |

---

## CarouselCardHeader

Displays the image section of the card.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| imgSrc | string | Required | Image source |
| imgAlt | string | "" | Image alt text |
| className | string | undefined | Custom styling classes |

---

## CarouselCardContent

Handles title and description content.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| title | string | Required | Card title |
| description | string | Required | Card description |
| className | string | undefined | Custom styling classes |

---

## CarouselCardFooter

Handles action button rendering.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| buttonText | string | undefined | Button text |
| onButtonClick | () => void | undefined | Button click handler |
| className | string | undefined | Custom styling classes |

---

# Navigation Buttons

The carousel includes reusable navigation button components:

```tsx
<PrevButton />
<NextButton />
```

These buttons:

- Automatically disable when scrolling ends
- Support custom icons
- Accept all native button props
- Include accessibility support

---

# Custom Navigation Example

```tsx
<PrevButton aria-label="Previous slide">
  <ArrowLeft className="w-5 h-5" />
</PrevButton>

<NextButton aria-label="Next slide">
  <ArrowRight className="w-5 h-5" />
</NextButton>
```

---

# Embla Configuration

Current carousel configuration:

```tsx
useEmblaCarousel({
  loop: false,
  duration: 40,
  align: "start",
  slidesToScroll: "auto",
});
```

### Options Explained

| Option | Value | Description |
|---|---|---|
| loop | false | Prevents infinite looping |
| duration | 40 | Controls scroll animation speed |
| align | "start" | Aligns slides from the start |
| slidesToScroll | "auto" | Automatically calculates scrolling |

---

# Empty State

If no data is provided, the carousel displays:

```tsx
No carousel items to display.
```

---

# Styling

The carousel uses design tokens from `globals.css`:

- `bg-canvas`
- `bg-surface`
- `text-fg`
- `text-fg-muted`
- `border-border`
- `bg-primary`
- `bg-primary-hover`
- `focus-ring-visible`

---

# Custom Styling Example

```tsx
<CarouselCard className="border border-border shadow-lg rounded-2xl" />
```

```tsx
<CarouselCardContent className="text-center" />
```

---

# Accessibility

The carousel includes:

- Keyboard-focus support
- Accessible navigation buttons
- `aria-label` support
- Proper button semantics

Example:

```tsx
<NextButton aria-label="Next slide" />
```

---

# File Structure

```bash
carousel/
├── Carousel.tsx
├── CarouselArrowButton.tsx
├── CarouselCard.tsx
└── readme.md
```

---

# Temporary Dummy Data

`cardDetails.ts` inside:

```bash
src/lib/data/cardDetails.ts
```

is currently used as a temporary dummy data source for development and testing purposes.

---

# Notes

- `data` must always be an array.
- Every carousel item should contain a unique combination of content.
- Navigation buttons automatically disable at boundaries.
- `CarouselCardFooter` button is optional.
- The carousel is fully responsive by default.

- Lucide React Icons