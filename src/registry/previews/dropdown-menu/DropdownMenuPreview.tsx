"use client";

import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownShortcut,
  DropdownSeparator,
  DropdownSub,
} from "@/components/ui/dropdown-menu/DropdownMenu";

export function DropdownDefaultPreview() {
  return (
    <div className="w-full max-w-xl flex justify-center mx-auto">
      <Dropdown>
        <DropdownTrigger>Open Menu</DropdownTrigger>
        <DropdownContent>
          <DropdownItem>Profile</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
}

export function DropdownStandardPreview() {
  return (
    <div className="w-full max-w-xl flex justify-center mx-auto">
      <Dropdown>
        <DropdownTrigger>Account Settings</DropdownTrigger>
        <DropdownContent>
          <DropdownLabel>My Account</DropdownLabel>
          <DropdownItem href="/profile">Profile</DropdownItem>
          <DropdownItem href="/settings">
            Settings
            <DropdownShortcut>⌘S</DropdownShortcut>
          </DropdownItem>
          
          <DropdownSeparator />
          
          <DropdownSub label="Team Matrix">
            <DropdownItem>Members</DropdownItem>
            <DropdownItem>Permissions</DropdownItem>
          </DropdownSub>
          
          <DropdownSeparator />
          
          <DropdownItem className="text-danger hover:bg-danger-subtle">Logout</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function DropdownArrangementsPreview() {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center w-full max-w-xl mx-auto">
      {/* Category 1: Standard Simple Action Dropdown */}
      <Dropdown>
        <DropdownTrigger>Basic Actions</DropdownTrigger>
        <DropdownContent>
          <DropdownItem>Quick Profile</DropdownItem>
          <DropdownItem>App Settings</DropdownItem>
        </DropdownContent>
      </Dropdown>

      {/* Category 2: Complex Settings Matrix */}
      <Dropdown>
        <DropdownTrigger>Account Settings</DropdownTrigger>
        <DropdownContent>
          <DropdownLabel>My Account</DropdownLabel>
          <DropdownItem href="/profile">Profile</DropdownItem>
          <DropdownItem href="/settings">
            Settings
            <DropdownShortcut>⌘S</DropdownShortcut>
          </DropdownItem>
          
          <DropdownSeparator />
          
          <DropdownSub label="Team Matrix">
            <DropdownItem>Members</DropdownItem>
            <DropdownItem>Permissions</DropdownItem>
          </DropdownSub>
          
          <DropdownSeparator />
          
          <DropdownItem className="text-danger hover:bg-danger-subtle">Logout</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
}