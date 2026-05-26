// import React from "react";

// const page = () => {
//   return <select />;
// };

// export default page;
"use client";
import { Select } from "@/components/ui/select/Select";
import { SelectGroup } from "@/components/ui/select/Select-Group";
import { SelectItem } from "@/components/ui/select/select-Items";
export default function () {
  return (
    <Select title="yoyoo">
      <SelectGroup title="Fruits">
        <SelectItem>Apple</SelectItem>
        <SelectItem>Banana</SelectItem>
        <SelectItem>Orange</SelectItem>
        <SelectItem>Blueberry</SelectItem>
        <SelectItem>Strawberry</SelectItem>
        <SelectItem>Grapes</SelectItem>
        <SelectItem>Pineapple</SelectItem>
      </SelectGroup>

      <SelectGroup title="Vegetables">
        <SelectItem>Carrot</SelectItem>
        <SelectItem>Broccoli</SelectItem>
        <SelectItem>Spinach</SelectItem>
        <SelectItem>Tomato</SelectItem>
        <SelectItem>Cucumber</SelectItem>
        <SelectItem>Bell Pepper</SelectItem>
        <SelectItem>Onion</SelectItem>
      </SelectGroup>
    </Select>
  );
}
