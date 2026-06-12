"use client";

import { Calendar } from "@/components/ui/calendar/Calendar";

// --- Helper Functions for Date Logic ---
const getToday = () => new Date();

const getFutureDate = (daysAhead: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date;
};

const getFutureMonth = (monthsAhead: number) => {
  const date = new Date();
  date.setMonth(date.getMonth() + monthsAhead);
  return date;
};

// --- Variant 1: Default (Single Mode) ---
export function CalendarDefaultPreview() {
  return (
    <div className="flex justify-center items-center p-4">
      <Calendar 
        mode="single" 
        defaultValue={getToday()} 
      />
    </div>
  );
}

// --- Variant 2: Custom Configuration (Mon Start & Hidden Outside Days) ---
export function CalendarCustomConfigPreview() {
  return (
    <div className="flex justify-center items-center p-4">
      <Calendar
        mode="single"
        weekStartsOn={1} // Week starts on Monday
        showOutsideDays={false} // Hides days from previous/next months
        defaultValue={getToday()}
      />
    </div>
  );
}

// --- Variant 3: Date Constraints (Min/Max Limits) ---
export function CalendarMinMaxPreview() {
  return (
    <div className="flex justify-center items-center p-4">
      <Calendar
        mode="single"
        minDate={getToday()} // Cannot select past dates
        maxDate={getFutureMonth(2)} // Limits selection to 2 months out
        defaultValue={getToday()}
      />
    </div>
  );
}

// --- Variant 4: Range Selection ---
export function CalendarRangePreview() {
  return (
    <div className="flex justify-center items-center p-4">
      <Calendar
        mode="range"
        defaultValue={{
          from: getToday(),
          to: getFutureDate(5), // Pre-selects a 5-day range
        }}
      />
    </div>
  );
}