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
} from "@/components/ui/dropdown-menu/DropDownMenu";

export function DropdownDefaultPreview() {
  return (
    <div className="w-full max-w-xl flex justify-center">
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
    <div className="w-full max-w-xl flex justify-center">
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