"use client";

import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

export function SelectDefaultPreview() {
  return (
    <div className="w-full max-w-sm">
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
    <div className="w-full max-w-sm">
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
    <div className="w-full max-w-sm">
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
