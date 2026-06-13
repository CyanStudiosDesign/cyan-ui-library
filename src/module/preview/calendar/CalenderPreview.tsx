"use client";

import { Calendar } from "@/components/ui/calendar/Calendar";



// --- Variant 1: Default (Single Mode) ---
export function CalendarDefaultPreview() {
  return (
    <div className="flex items-center gap-4 text-center">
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
    <div className="flex items-center gap-4 text-center">
      <Calendar
        mode="single"
        weekStartsOn={1}
        className="w-xs shadow-xl border border-border/80 bg-surface rounded-3xl"
        showOutsideDays={false}
        defaultValue={new Date()}
      />
    </div>
  );
}

// --- Variant 3: Date Constraints (Min/Max Limits) ---
export function CalendarMinMaxPreview() {
  return (
    <div className="flex justify-center items-center p-4">
      <div className="flex items-center gap-4 text-center">
        <Calendar
          mode="single"
          weekStartsOn={1}
          className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
          minDate={new Date()}
          maxDate={new Date(new Date().setMonth(new Date().getMonth() + 2))}
          defaultValue={new Date()}
        />
      </div>
    </div>
  );
}

// --- Variant 4: Range Selection ---
export function CalendarRangePreview() {
  return (
    <div className="flex items-center gap-4 text-center">
      <Calendar
        mode="range"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
      />
    </div>
  );
}
