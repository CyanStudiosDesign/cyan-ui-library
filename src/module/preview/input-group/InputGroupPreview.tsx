"use client";

import { Inputgroup } from "@/components/ui/input-group/Inputgroup";
import { Inputinline } from "@/components/ui/input-group/Inputinline";

export function InputGroupDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex">
      <div className="flex flex-col gap-4">
        {/* Leading Icon Search Layout */}
        <Inputgroup placeholder="Search active deployments..." />
        
        {/* Trailing Icon Password Layout */}
        <Inputinline placeholder="Enter configuration key" />
      </div>
    </div>
  );
}