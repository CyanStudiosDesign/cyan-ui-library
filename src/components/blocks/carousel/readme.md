# Carousel Component

A highly flexible, accessible, and modular carousel component built using Embla Carousel with a compound component architecture inspired by Shadcn/UI.

Designed for scalable UI systems with responsive layouts, equal-height cards, customizable content slots, and clean Tailwind integration.

---

# Features

- Responsive multi-column layouts
- Equal-height card system
- Modular compound component API
- Embla Carousel powered
- Tailwind CSS based
- Accessible navigation controls
- Flexible content structure
- Customizable styling support
- Layout-safe card stretching
- Reusable UI architecture

---

# Installation

Install the required dependencies:

npm install embla-carousel-react lucide-react

or

yarn add embla-carousel-react lucide-react

or

pnpm add embla-carousel-react lucide-react

---

# Import Components

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/blocks/carousel/Carousel";

import {
  CarouselCard,
  CarouselCardHeader,
  CarouselCardContent,
  CarouselCardFooter,
} from "@/components/blocks/carousel/CarouselCard";
```

---

# Basic Usage

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/blocks/carousel/Carousel";

import {
  CarouselCard,
  CarouselCardHeader,
  CarouselCardContent,
  CarouselCardFooter,
} from "@/components/blocks/carousel/CarouselCard";

import { data } from "@/lib/data/cardDetails";

export default function Example() {
  return (
    <Carousel columns={{ sm: "1", md: "2", lg: "3" }}>
      <CarouselContent>
        {data.map((item, index) => (
          <CarouselItem key={index}>
            <CarouselCard>
              <CarouselCardHeader
                imgSrc={item.img}
                imgAlt={item.name}
              />

              <CarouselCardContent
                title={item.name}
                description={item.content}
              />

              {item.buttonText && (
                <CarouselCardFooter
                  buttonText={item.buttonText}
                  onButtonClick={item.onButtonClick}
                />
              )}
            </CarouselCard>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
```

---

# Data Structure

```ts
export interface CarouselItemData {
  name: string;
  img: string;
  content: string;
  buttonText?: string;
  onButtonClick?: () => void;
}
```

---

# Responsive Columns

```tsx
<Carousel columns={{ sm: "1", md: "2", lg: "4" }}>
```

- sm → 1–2 slides
- md → 1–3 slides
- lg → 1–4 slides

---

# Components API

## Carousel

Main wrapper that initializes the Embla engine and manages carousel state.

Props:
- columns
- opts
- plugins

---

## CarouselContent

Handles the viewport and horizontal slide track.

---

## CarouselItem

Represents a single slide item with responsive sizing support.

---

## CarouselCard

Card container using:

flex flex-col h-full

Ensures equal-height cards across the carousel.

---

## CarouselCardHeader

Image section component.

Props:
- imgSrc
- imgAlt

---

## CarouselCardContent

Content body section with title and description.

Props:
- title
- description

---


# Navigation Controls

```tsx
<CarouselPrevious />
<CarouselNext />
```

# Empty State Handling

```tsx
if (!data || data.length === 0) {
  return (
    <div className="w-full text-center py-10 text-fg-muted">
      No carousel items to display.
    </div>
  );
}
```

---

# File Structure

carousel/
├── Carousel.tsx
├── CarouselArrowButton.tsx
├── CarouselCard.tsx
└── README.md

---