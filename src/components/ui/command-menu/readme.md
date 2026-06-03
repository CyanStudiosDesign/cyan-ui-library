# Command Component

A fully composable, searchable, and accessible Command Palette component built with React, TypeScript, Tailwind CSS, and Lucide React.

Inspired by modern command menus such as Raycast, VS Code Command Palette, and Spotlight Search, this component provides a powerful keyboard-driven interface for navigation, actions, and quick search experiences.

---

# Features

* Compound Component Architecture
* Command Palette Modal
* Search Functionality
* Keyboard Shortcut Support (Ctrl/Cmd + K)
* Click Outside Detection
* Escape Key Support
* Search Filtering
* Empty State Support
* Grouped Commands
* Keyboard Shortcut Display
* Disabled Items Support
* Controlled & Uncontrolled Modes
* Accessibility Support

---

# Installation

Required dependency:

```bash
npm install lucide-react
```

---

# Import

```tsx
import {
  Command,
  CommandTrigger,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandShortcut,
  CommandSeparator,
} from "@/components/ui/command";
```

---

# Basic Usage

```tsx
<Command>

  <CommandTrigger>
    Open Command Menu
  </CommandTrigger>

  <CommandInput />

  <CommandList>

    <CommandGroup heading="General">

      <CommandItem>
        Dashboard
      </CommandItem>

      <CommandItem>
        Settings
      </CommandItem>

    </CommandGroup>

  </CommandList>

</Command>
```

---

# Complete Example

```tsx
<Command>

  <CommandTrigger>
    Search Commands
  </CommandTrigger>

  <CommandInput />

  <CommandList>

    <CommandGroup heading="Navigation">

      <CommandItem
        keywords={["dashboard", "home"]}
        onSelect={() => console.log("Dashboard")}
      >
        Dashboard

        <CommandShortcut>
          ⌘D
        </CommandShortcut>
      </CommandItem>

      <CommandItem
        keywords={["settings", "preferences"]}
      >
        Settings

        <CommandShortcut>
          ⌘S
        </CommandShortcut>
      </CommandItem>

    </CommandGroup>

    <CommandSeparator />

    <CommandGroup heading="Actions">

      <CommandItem>
        Create Project
      </CommandItem>

      <CommandItem disabled>
        Delete Workspace
      </CommandItem>

    </CommandGroup>

    <CommandEmpty>
      No results found.
    </CommandEmpty>

  </CommandList>

</Command>
```

---

# Keyboard Shortcuts

The command palette can be opened globally using:

```txt
Ctrl + K
```

or

```txt
⌘ + K
```

Implementation:

```tsx
if (e.key.toLowerCase() === "k" &&
   (e.metaKey || e.ctrlKey))
```

Benefits:

* Faster navigation
* Improved productivity
* Familiar UX pattern

---

# Search Functionality

Search is built directly into the component.

```tsx
<CommandInput />
```

Every item automatically participates in filtering.

Example:

```tsx
<CommandItem
  keywords={[
    "dashboard",
    "home",
    "analytics"
  ]}
>
  Dashboard
</CommandItem>
```

Searching:

```txt
home
```

or

```txt
analytics
```

will still match Dashboard.

---

# Component Overview

## Command

Root provider component.

Responsibilities:

* Open state management
* Search state management
* Keyboard shortcuts
* Overlay rendering
* Context distribution

Supports:

```tsx
open?: boolean
onOpenChange?: (open) => void
```

This allows both:

* Controlled mode
* Uncontrolled mode

---

## CommandTrigger

Opens the command palette.

Example:

```tsx
<CommandTrigger>
  Search
</CommandTrigger>
```

---

## CommandInput

Search field component.

Features:

* Live filtering
* Search state synchronization
* Built-in search icon

Example:

```tsx
<CommandInput
  placeholder="Search commands..."
/>
```

---

## CommandList

Container for command items.

Example:

```tsx
<CommandList>
  ...
</CommandList>
```

Features:

* Scroll support
* Maximum height control
* Listbox semantics

---

## CommandGroup

Used to organize commands.

Example:

```tsx
<CommandGroup heading="Navigation">
  ...
</CommandGroup>
```

Behavior:

* Heading disappears while searching
* Cleaner search results

---

## CommandItem

Selectable command row.

Supports:

```tsx
onSelect
disabled
keywords
```

Example:

```tsx
<CommandItem
  keywords={["profile", "account"]}
>
  Profile
</CommandItem>
```

---

## CommandEmpty

Displays when no results match.

Example:

```tsx
<CommandEmpty>
  No commands found.
</CommandEmpty>
```

Behavior:

Appears only when:

```txt
Search Exists
AND
No Visible Items Exist
```

---

## CommandShortcut

Displays keyboard shortcuts.

Example:

```tsx
<CommandShortcut>
  ⌘K
</CommandShortcut>
```

Output:

```txt
Search                    ⌘K
```

---

## CommandSeparator

Visual divider.

Example:

```tsx
<CommandSeparator />
```

Behavior:

Automatically hides while searching.

This reduces visual clutter.

---

# Disabled Items

Items support disabled state.

```tsx
<CommandItem disabled>
  Delete Workspace
</CommandItem>
```

Disabled behavior:

* Cannot be clicked
* Cannot be selected
* Cannot trigger actions
* Reduced opacity
* Cursor disabled

Applied styling:

```txt
opacity-50
cursor-not-allowed
pointer-events-none
```

---

# Empty State Handling

The component automatically tracks visible commands.

When:

```txt
Search Query Exists
AND
Visible Item Count = 0
```

The empty state appears.

Example:

```tsx
<CommandEmpty>
  No results found.
</CommandEmpty>
```

---

# Search Architecture

Every command registers itself with the provider.

```tsx
registerItem(...)
```

and removes itself when destroyed.

```tsx
unregisterItem(...)
```

Benefits:

* Accurate result tracking
* Reliable empty states
* Efficient filtering

---

# Overlay Behavior

The command menu renders as a modal overlay.

Features:

* Fixed positioning
* Backdrop blur
* Dark overlay
* Centered content

```tsx
fixed inset-0
```

```tsx
bg-black/50
```

```tsx
backdrop-blur-sm
```

Benefits:

* Focused user experience
* Professional appearance
* Prevents background distractions

---

# Accessibility

Includes:

```tsx
role="listbox"
```

```tsx
role="group"
```

```tsx
role="option"
```

Benefits:

* Screen reader compatibility
* Semantic structure
* Improved accessibility

---

# Context Architecture

The component uses React Context to manage:

```tsx
isOpen
searchQuery
visibleItemsCount
registerItem
unregisterItem
```

Benefits:

* No prop drilling
* Cleaner APIs
* Easier scalability
* Better maintainability

---


