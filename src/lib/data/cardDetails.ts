// src/lib/data/cardDetails.ts

export interface CarouselItemData {
  name: string;
  img: string;
  content: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export const data: CarouselItemData[] = [
  {
    name: "Bhabani Shankar",
    img: "img-1",
    buttonText:"Read More",
    content: "Excellent performance thresholds. The custom component architecture integrates smoothly with modern layouts.",
  },
  {
    name: "Sarah Jenkins",
    img: "img-2",
    buttonText:"Read More",
    content: "The contextual sub-component state isolation is highly effective. Render operations are fast and clean.",
  },
  {
    name: "David Chen",
    img: "img-3",
    buttonText:"Read More",
    content: "Beautiful architectural composition. The flexible basis layouts eliminate rigid media queries completely.",
  },
  {
    name: "Elena Rostova",
    img: "img-4",
    buttonText:"Read More",
    content: "Impressive structural layout. Native pointer interactions on mobile viewports function seamlessly.",
  },
  {
    name: "Marcus Vance",
    img: "img-5",
    buttonText:"Read More",
    content: "The touch drag acceleration profile matches standard desktop mouse track operations beautifully.",
  },
  {
    name: "Aisha Rahman",
    img: "img-6",
    buttonText:"Read More",
    content: "Highly configurable design system tokens make styling variations straightforward to implement.",
  },
  {
    name: "Liam O'Connor",
    img: "img-7",
    buttonText:"Read More",
    content: "Boundary checks are strict and execution loops track structural array indices without hitching.",
  },
  {
    name: "Zoe Amari",
    img: "img-8",
    buttonText:"Read More",
    content: "The responsive breakpoint configuration automatically handles complex ultra-wide grid elements.",
  },
];

export default data;