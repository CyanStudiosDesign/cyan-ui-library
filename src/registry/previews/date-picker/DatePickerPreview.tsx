"use client";

import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";

export function DatePickerDefaultPreview() {
  return (
    <div className="flex w-full justify-center">
      <DatePicker placeholder="Select a date" />
    </div>
  );
}

export function DatePickerControlledPreview() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 6, 13));

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <DatePicker value={date} onChange={setDate} align="center" />
      <p className="text-sm text-fg-muted">
        Selected:{" "}
        <span className="font-medium text-fg">
          {date ? date.toLocaleDateString() : "None"}
        </span>
      </p>
    </div>
  );
}

export function DatePickerConstraintsPreview() {
  const today = new Date();
  const nextMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    today.getDate()
  );

  return (
    <div className="flex w-full justify-center">
      <DatePicker
        placeholder="Book a slot"
        minDate={today}
        maxDate={nextMonth}
        weekStartsOn={1}
        dateFormat={{ month: "short", day: "numeric", year: "numeric" }}
      />
    </div>
  );
}
