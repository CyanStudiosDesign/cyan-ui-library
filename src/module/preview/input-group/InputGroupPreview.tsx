"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input-group/Inputgroup";

export function InputGroupDefaultPreview() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="w-full max-w-md p-4 flex items-center justify-center">
      <Input 
        icon={Search} 
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search active deployments..." 
      />
    </div>
  );
}