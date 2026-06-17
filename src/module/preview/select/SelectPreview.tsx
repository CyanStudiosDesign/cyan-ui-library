"use client";

import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

export function SelectDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Select title="Select your favorite snack">
        <SelectGroup title="Fruits" showDivider={true}>
          <SelectItem>Apple</SelectItem>
          <SelectItem>Mango</SelectItem>
          <SelectItem>Banana</SelectItem>
        </SelectGroup>

        <SelectGroup title="Veggies" showDivider={false}>
          <SelectItem>Carrot</SelectItem>
          <SelectItem>Broccoli</SelectItem>
        </SelectGroup>
      </Select>
    </div>
  );
}

export function SelectCountriesPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Select title="Select a country">
        <SelectGroup title="Asia" showDivider={true}>
          <SelectItem>India</SelectItem>
          <SelectItem>Japan</SelectItem>
          <SelectItem>Singapore</SelectItem>
        </SelectGroup>

        <SelectGroup title="Europe" showDivider={false}>
          <SelectItem>Germany</SelectItem>
          <SelectItem>France</SelectItem>
          <SelectItem>Italy</SelectItem>
        </SelectGroup>
      </Select>
    </div>
  );
}

export function SelectFrameworksPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Select title="Choose a framework">
        <SelectGroup title="Frontend" showDivider={true}>
          <SelectItem>React</SelectItem>
          <SelectItem>Vue</SelectItem>
          <SelectItem>Angular</SelectItem>
        </SelectGroup>

        <SelectGroup title="Backend" showDivider={false}>
          <SelectItem>Spring Boot</SelectItem>
          <SelectItem>Express</SelectItem>
          <SelectItem>Laravel</SelectItem>
        </SelectGroup>
      </Select>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function SelectVariantsPreview() {
  return (
    <div className="flex flex-wrap gap-6 items-start w-full max-w-2xl mx-auto justify-center">
      {/* Category 1: Simple Selection Layout without group dividers */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        <span className="text-xs font-semibold text-fg-muted">Flat List Picker</span>
        <Select title="Choose account role">
          <SelectItem>Administrator</SelectItem>
          <SelectItem>Developer</SelectItem>
          <SelectItem>Billing Access</SelectItem>
        </Select>
      </div>

      {/* Category 2: Complex Grouped Selection */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        <span className="text-xs font-semibold text-fg-muted">Grouped Section Picker</span>
        <Select title="Select your favorite snack">
          <SelectGroup title="Fruits" showDivider={true}>
            <SelectItem>Apple</SelectItem>
            <SelectItem>Mango</SelectItem>
          </SelectGroup>
          <SelectGroup title="Veggies" showDivider={false}>
            <SelectItem>Carrot</SelectItem>
            <SelectItem>Broccoli</SelectItem>
          </SelectGroup>
        </Select>
      </div>
    </div>
  );
}