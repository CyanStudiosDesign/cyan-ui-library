"use client";

import { useState } from "react";
import { Calendar, type CalendarRange } from "./Calendar";

export function Playground({ values }: { values: Record<string, string> }) {
  const mode = (values.mode || "range") as "single" | "range";
  const numberOfMonths = Number(values.numberOfMonths || "1") as 1 | 2;
  const weekStartsOn = Number(values.weekStartsOn || "0") as 0 | 1;
  const showOutsideDays = values.showOutsideDays !== "false";

  const [singleDate, setSingleDate] = useState<Date | undefined>(new Date());
  const [range, setRange] = useState<CalendarRange>({
    from: new Date(),
    to: new Date(Date.now() + 4 * 86400000),
  });

  if (mode === "range") {
    return (
      <Calendar
        mode="range"
        value={range}
        onChange={setRange}
        numberOfMonths={numberOfMonths}
        weekStartsOn={weekStartsOn}
        showOutsideDays={showOutsideDays}
      />
    );
  }

  return (
    <Calendar
      mode="single"
      value={singleDate}
      onChange={setSingleDate}
      numberOfMonths={numberOfMonths}
      weekStartsOn={weekStartsOn}
      showOutsideDays={showOutsideDays}
      showFooter
    />
  );
}

export function CalendarDefaultPreview() {
  const [range, setRange] = useState<CalendarRange>({
    from: new Date(),
    to: new Date(Date.now() + 4 * 86400000),
  });
  return <Calendar mode="range" value={range} onChange={setRange} />;
}

export function CalendarCustomConfigPreview() {
  return <Calendar mode="single" weekStartsOn={1} defaultValue={new Date()} />;
}

export function CalendarMinMaxPreview() {
  return (
    <Calendar
      mode="single"
      minDate={new Date()}
      maxDate={new Date(new Date().setMonth(new Date().getMonth() + 2))}
      defaultValue={new Date()}
    />
  );
}

export function CalendarRangePreview() {
  return <Calendar mode="range" />;
}

export function CalendarMultipleMonthsPreview() {
  return <Calendar mode="range" numberOfMonths={2} />;
}
