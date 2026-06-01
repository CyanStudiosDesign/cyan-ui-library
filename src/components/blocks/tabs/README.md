# Tabs Component

A modern and interactive tabs component built using React and Tailwind CSS.

This component allows users to switch between different sections such as:

- Overview
- Analytics
- Reports
- Settings

The content changes dynamically when a tab is clicked using React state management.

---

# Preview

The component includes:

- Dark theme UI
- Interactive tabs
- Dynamic content rendering
- Clean card layout
- Hover effects
- Responsive structure

Watch this component in dark theme for the best UI experience.

---

# Tech Stack

- React
- JavaScript
- Tailwind CSS

---

# Component Structure

```bash
tabs/
│
├── Tabs.jsx
└── README.md
```

---

# How This Component Works

# 1. Client Component

```jsx
"use client";
```

This line makes the component a client-side component in Next.js.

It allows the component to use:

- React hooks
- state management
- click events
- interactivity

---

# 2. Importing React and useState

```jsx
import React, { useState } from "react";
```

- `React` is imported to create the component.
- `useState` is imported to manage dynamic content.

---

# 3. useState Hook

```jsx
const [content, setContent] = useState({
  title: "Overview",
  desc: "View your key metrics and recent project activity.",
  info: "You have 12 active projects and 3 pending tasks."
});
```

The `useState` hook stores the currently selected tab content.

## State Variables

| Variable | Purpose |
|---|---|
| `content` | Stores current tab data |
| `setContent` | Updates tab content |

---

# 4. Main Container

```jsx
<div className="w-full h-screen bg-zinc-900 flex flex-col gap-2 justify-center items-left pl-30">
```

This div creates the full page layout.

## Tailwind Classes Used

| Class | Purpose |
|---|---|
| `w-full` | Full width |
| `h-screen` | Full screen height |
| `bg-zinc-900` | Dark background |
| `flex` | Enables flexbox |
| `flex-col` | Vertical layout |
| `gap-2` | Adds spacing |
| `justify-center` | Centers vertically |
| `pl-30` | Left padding |

---

# 5. Tabs Navigation Bar

```jsx
<div className="w-80 rounded-xl border-1 border-zinc-700 h-8 bg-zinc-800 flex flex-row justify-between items-center px-3 text-sm">
```

This container holds all the tabs.

## Features

- Rounded corners
- Dark UI
- Border styling
- Horizontal layout
- Even spacing between tabs

---

# 6. Tab Buttons

Each tab is created using a `<div>` with an `onClick` event.

Example:

```jsx
<div onClick={() => setContent({...})}>
  Overview
</div>
```

When the user clicks a tab:

- `setContent()` updates the state
- React re-renders the component
- New content appears automatically

---

# 7. Dynamic Content Card

```jsx
<div className="w-100 rounded-2xl border-1 border-zinc-700 h-30 bg-zinc-800 flex flex-col gap-2 justify-center items-start p-3">
```

This card displays the active tab content.

The card dynamically updates based on the selected tab.

---

# 8. Dynamic Data Rendering

```jsx
<h1>{content.title}</h1>
<div>{content.desc}</div>
<div>{content.info}</div>
```

The component reads values directly from the `content` state object.

## Displayed Data

| Property | Purpose |
|---|---|
| `title` | Tab heading |
| `desc` | Description |
| `info` | Extra information |

---

# Tabs Included

## Overview

Displays:

- project activity
- key metrics
- pending tasks

---

## Analytics

Displays:

- performance tracking
- engagement metrics
- growth trends

---

## Reports

Displays:

- report export information
- downloadable reports
- data analysis details

---

## Settings

Displays:

- account preferences
- notifications
- themes
- security settings

---

# Tailwind CSS Classes Used

| Class | Purpose |
|---|---|
| `bg-zinc-900` | Main dark background |
| `bg-zinc-800` | Card background |
| `border-zinc-700` | Border color |
| `text-zinc-200` | Light heading text |
| `text-zinc-500` | Muted paragraph text |
| `hover:text-zinc-300` | Hover effect |
| `rounded-xl` | Rounded corners |
| `rounded-2xl` | Large rounded corners |
| `p-3` | Padding |
| `gap-2` | Spacing |

---

# Features

- Interactive tabs
- Dynamic content switching
- React state management
- Clean UI
- Dark theme design
- Hover effects
- Reusable structure
- Beginner friendly code

---

# Usage

```jsx
import Tabs from "./Tabs";
```

---

# Example

```jsx
function App() {
  return (
    <div className="bg-black min-h-screen">
      <Tabs />
    </div>
  );
}
```

---

# Customization

You can easily customize:

- colors
- spacing
- typography
- tab width
- hover effects
- card size
- border radius

using Tailwind utility classes.

---

# Notes

- This component uses Tailwind CSS utility classes directly.
- Global CSS or theme variables are not used.
- The content is currently static but can be connected to APIs or databases.

---

