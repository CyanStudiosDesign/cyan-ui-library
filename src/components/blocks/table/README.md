# Invoice Table Component

A modern and responsive invoice table component built using React and Tailwind CSS.

This component displays invoice details such as:

- Invoice Number
- Payment Status
- Payment Method
- Amount

The component is fully dynamic and renders invoice data using the JavaScript `.map()` method.

---

# Preview

The table includes:

- Dark theme UI
- Hover effects
- Footer total section
- Clean spacing
- Responsive centered layout

Watch this component in dark theme for the best UI experience.

---

# Tech Stack

- React
- JavaScript
- Tailwind CSS

---

# Component Structure

```bash
table/
│
├── Body.jsx
└── README.md
```

---

# How This Component Works

## 1. Import React

```jsx
import React from "react";
```

React is imported to create the component.

---

# 2. Data Array

```jsx
const data = [
  {
    Invoice :"INV001",
    Status : "Paid",
    Method : "Credit Card",
    Amount : "$2500.00"
  }
]
```

A `data` array is created at the top of the file.

Each object inside the array represents one invoice.

Every invoice contains:

| Property | Description |
|---|---|
| `Invoice` | Invoice ID |
| `Status` | Payment status |
| `Method` | Payment method |
| `Amount` | Invoice amount |

---

# 3. Functional Component

```jsx
export default function Body()
```

A React functional component named `Body` is created and exported.

This component returns the complete invoice table UI.

---

# 4. Main Container

```jsx
<div className="flex justify-center items-center h-screen w-full flex-col gap-4">
```

This div is used to center the content on the screen.

### Tailwind Classes Used

| Class | Purpose |
|---|---|
| `flex` | Enables flexbox |
| `justify-center` | Centers horizontally |
| `items-center` | Centers vertically |
| `h-screen` | Full screen height |
| `w-full` | Full width |
| `flex-col` | Vertical layout |
| `gap-4` | Adds spacing |

---

# 5. Table Element

```jsx
<table className="w-[500px] border-collapse text-white">
```

Creates the invoice table.

### Styling Used

| Class | Purpose |
|---|---|
| `w-[500px]` | Fixed table width |
| `border-collapse` | Removes double borders |
| `text-white` | White text color |

---

# 6. Table Header

```jsx
<thead>
```

The table header contains column titles.

### Columns

- Invoice
- Status
- Method
- Amount

```jsx
<tr className="hover:bg-zinc-800 border-b border-zinc-800">
```

Adds:

- bottom border
- hover background effect

---

# 7. Table Body

```jsx
<tbody>
```

The table body renders all invoices dynamically using `.map()`.

```jsx
{data.map((data) => (
```

The `.map()` method loops through every invoice object and creates a new table row.

Each row displays:

```jsx
<td>{data.Invoice}</td>
<td>{data.Status}</td>
<td>{data.Method}</td>
<td>{data.Amount}</td>
```

---

# 8. Key Property

```jsx
key={data.Invoice}
```

React requires a unique `key` for every item inside a loop.

Here, the invoice ID is used as the unique key.

---

# 9. Table Footer

```jsx
<tfoot>
```

The footer section displays the total amount.

```jsx
<td colSpan={3}>Total</td>
```

`colSpan={3}` merges three columns into one cell.

The final column shows the total amount.

---

# 10. Footer Description

```jsx
<div className="text-zinc-400">
  A list of your recent invoices.
</div>
```

Displays a small muted description below the table.

---

# Tailwind CSS Classes Used

| Class | Purpose |
|---|---|
| `bg-zinc-900` | Dark background |
| `hover:bg-zinc-800` | Hover effect |
| `border-zinc-800` | Border color |
| `text-white` | White text |
| `text-zinc-400` | Muted text |
| `text-right` | Align text right |
| `p-2` | Padding |
| `font-bold` | Bold text |

---

# Features

- Dynamic invoice rendering
- Clean dark UI
- Hover effects
- Responsive centered layout
- Footer total section
- Reusable component structure
- Beginner friendly code

---

# Usage

```jsx
import Body from "./Body";
```

---

# Example

```jsx
function App() {
  return (
    <div className="bg-black min-h-screen">
      <Body />
    </div>
  );
}
```

---

# Customization

You can easily customize:

- table width
- colors
- typography
- spacing
- hover effects
- borders

using Tailwind utility classes.

---

# Notes

- This component uses Tailwind CSS utility classes directly.
- Global CSS or theme variables are not used in this component.
- The table data is currently static but can easily be replaced with API data.

---

