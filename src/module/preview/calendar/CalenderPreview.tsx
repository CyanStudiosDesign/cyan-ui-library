"use client";

import * as React from "react";
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar/Calendar";

// --- Variant 1: Default (Single Mode) ---
export function CalendarDefaultPreview() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="single"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
      />
    </div>
  );
}

// --- Variant 2: Custom Configuration (Mon Start & Hidden Outside Days) ---
export function CalendarCustomConfigPreview() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="single"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
        showOutsideDays={false}
        defaultValue={new Date()}
      />
    </div>
  );
}

// --- Variant 3: Date Constraints (Min/Max Limits) ---
export function CalendarMinMaxPreview() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="single"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
        minDate={new Date()}
        maxDate={new Date(new Date().setMonth(new Date().getMonth() + 2))}
        defaultValue={new Date()}
      />
    </div>
  );
}

// --- Variant 4: Range Selection ---
export function CalendarRangePreview() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="range"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
      />
    </div>
  );
}

// --- Variant 5: Multiple Date Selection ---
export function CalendarMultipleMonthsPreview() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="multiple"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
      />
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function CalendarModesPreview() {
  const [singleDate, setSingleDate] = useState<Date | undefined>(new Date());
  const [multiDates, setMultiDates] = useState<Date[]>([]);
  const [dateRange, setDateRange] = useState<{ from: Date; to?: Date }>({
    from: new Date(),
    to: new Date(new Date().setDate(new Date().getDate() + 5))
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-5xl mx-auto">
      <div className="flex flex-col gap-2 items-center lg:items-start">
        <span className="text-xs font-semibold text-fg-muted">Single Picker</span>
        <Calendar mode="single" value={singleDate} onChange={setSingleDate} />
      </div>

      <div className="flex flex-col gap-2 items-center lg:items-start">
        <span className="text-xs font-semibold text-fg-muted">Multiple Days Selector</span>
        <Calendar mode="multiple" value={multiDates} onChange={setMultiDates} />
      </div>

      <div className="flex flex-col gap-2 items-center lg:items-start">
        <span className="text-xs font-semibold text-fg-muted">Range Picker (From → To)</span>
        <Calendar mode="range" value={dateRange} onChange={setDateRange} />
      </div>
    </div>
  );
}

export function CalendarConstraintsPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl mx-auto">
      <div className="flex flex-col gap-2 items-center md:items-start">
        <span className="text-xs font-semibold text-fg-muted">Date Bounds (Restricted)</span>
        <Calendar 
          mode="single" 
          minDate={new Date(2026, 0, 1)} 
          maxDate={new Date(2026, 11, 31)} 
        />
      </div>

      <div className="flex flex-col gap-2 items-center md:items-start">
        <span className="text-xs font-semibold text-fg-muted">International Flow (Starts on Monday)</span>
        <Calendar 
          mode="single" 
          weekStartsOn={1} 
          showOutsideDays={true} 
        />
      </div>
    </div>
  );
}