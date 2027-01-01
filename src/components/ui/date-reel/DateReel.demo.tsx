"use client";

import { useEffect, useState } from "react";
import {
  DateReel,
  type DateReelDateOrder,
  type DateReelHourFormat,
  type DateReelMode,
  type DateReelMonthFormat,
} from "./DateReel";

export function Playground({ values }: { values: Record<string, string> }) {
  const mode = (values.mode || "datetime") as DateReelMode;
  const variant = (values.variant || "surface") as "surface" | "glass";
  const dateOrder = (values.dateOrder || "dmy") as DateReelDateOrder;
  const monthFormat = (values.monthFormat || "short") as DateReelMonthFormat;
  const hourFormat = (values.hourFormat || "12") as DateReelHourFormat;
  const sound = values.sound === "true";
  const [date, setDate] = useState<Date>(() => new Date(2026, 0, 1, 9, 30, 0, 0));

  useEffect(() => {
    setDate(new Date());
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <DateReel
        value={date}
        onScrub={setDate}
        onChange={setDate}
        mode={mode}
        variant={variant}
        dateOrder={dateOrder}
        monthFormat={monthFormat}
        hourFormat={hourFormat}
        sound={sound}
      />
      <span className="text-xs font-mono text-fg-muted">
        {mode === "month-year"
          ? date.toLocaleDateString("en-US", { month: "long", year: "numeric" })
          : mode === "date"
            ? date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : mode === "time"
              ? date.toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: hourFormat === "12",
                })
              : date.toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: hourFormat === "12",
                })}
      </span>
    </div>
  );
}

export function DefaultPreview() {
  return <DateReel />;
}

export function DateOnlyPreview() {
  return <DateReel mode="date" />;
}

export function MonthYearPreview() {
  return <DateReel mode="month-year" />;
}
