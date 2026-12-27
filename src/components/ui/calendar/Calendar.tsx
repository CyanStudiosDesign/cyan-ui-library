"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { DateReel } from "@/components/ui/date-reel";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export type CalendarRange = { from?: Date; to?: Date };
export type SelectedCalendarRange = { from: Date; to?: Date };

export type CalendarBaseProps = {
  minDate?: Date;
  maxDate?: Date;
  showOutsideDays?: boolean;
  weekStartsOn?: 0 | 1;
  numberOfMonths?: 1 | 2;
  showFooter?: boolean;
  className?: string;
  classNames?: {
    months?: string;
    month_caption?: string;
    weekdays?: string;
    weekday?: string;
    grid?: string;
    day?: string;
    day_selected?: string;
    day_range_middle?: string;
    day_today?: string;
    day_outside?: string;
    day_disabled?: string;
  };
};

export type SingleCalendarProps = CalendarBaseProps & {
  mode?: "single";
  value?: Date;
  onChange?: (value: Date | undefined) => void;
  defaultValue?: Date;
};

export type MultipleCalendarProps = CalendarBaseProps & {
  mode: "multiple";
  value?: Date[];
  onChange?: (value: Date[]) => void;
  defaultValue?: Date[];
};

export type RangeCalendarProps = CalendarBaseProps & {
  mode: "range";
  value?: CalendarRange;
  onChange?: (value: SelectedCalendarRange) => void;
  defaultValue?: CalendarRange;
};

export type CalendarProps =
  | SingleCalendarProps
  | MultipleCalendarProps
  | RangeCalendarProps;

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const BASE_WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

const clearTime = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const isSameDay = (d1?: Date, d2?: Date) => {
  if (!d1 || !d2) return false;
  return (
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear()
  );
};

const formatShortDate = (d?: Date) =>
  d ? `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}` : "";

export const Calendar = ({
  mode = "single",
  value: controlledValue,
  onChange,
  defaultValue,
  minDate,
  maxDate,
  showOutsideDays = true,
  weekStartsOn = 0,
  numberOfMonths = 1,
  showFooter,
  className,
  classNames,
}: CalendarProps) => {
  const reduced = useReducedMotion();
  const isControlled = controlledValue !== undefined;

  const [internalValue, setInternalValue] = useState<
    Date | Date[] | CalendarRange | undefined
  >(defaultValue);

  const activeValue = isControlled ? controlledValue : internalValue;
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  const initialDate = useMemo(() => {
    if (mode === "single" && activeValue instanceof Date) return activeValue;
    if (mode === "multiple" && Array.isArray(activeValue) && activeValue.length > 0) {
      return activeValue[0];
    }
    if (
      mode === "range" &&
      activeValue &&
      typeof activeValue === "object" &&
      "from" in activeValue &&
      activeValue.from
    ) {
      return activeValue.from;
    }
    return new Date();
  }, [activeValue, mode]);

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [showReel, setShowReel] = useState(false);
  const [navDir, setNavDir] = useState<-1 | 1>(1);
  const [gridVisible, setGridVisible] = useState(true);

  useEffect(() => {
    if (reduced) {
      setGridVisible(true);
      return;
    }
    setGridVisible(false);
    const id = window.requestAnimationFrame(() => {
      setGridVisible(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, [viewYear, viewMonth, reduced]);

  const today = useMemo(() => clearTime(new Date()), []);
  const minTime = minDate ? clearTime(minDate).getTime() : -Infinity;
  const maxTime = maxDate ? clearTime(maxDate).getTime() : Infinity;

  const weekdays = useMemo(() => {
    return weekStartsOn === 1
      ? [...BASE_WEEKDAYS.slice(1), BASE_WEEKDAYS[0]]
      : BASE_WEEKDAYS;
  }, [weekStartsOn]);

  const isDateDisabled = useCallback(
    (date: Date) => {
      const t = clearTime(date).getTime();
      return t < minTime || t > maxTime;
    },
    [minTime, maxTime],
  );

  const handlePrevMonth = () => {
    playSound("click", { volume: 0.25 });
    setNavDir(-1);
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    playSound("click", { volume: 0.25 });
    setNavDir(1);
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (date: Date) => {
    if (isDateDisabled(date)) return;
    const clicked = clearTime(date);
    playSound("tick", { volume: 0.35 });

    if (mode === "single") {
      const current = activeValue as Date | undefined;
      const next = isSameDay(current, clicked) ? undefined : clicked;
      if (!isControlled) setInternalValue(next);
      (onChange as ((v: Date | undefined) => void) | undefined)?.(next);
      return;
    }

    if (mode === "multiple") {
      const current = Array.isArray(activeValue) ? activeValue : [];
      const exists = current.some((d) => isSameDay(d, clicked));
      const next = exists
        ? current.filter((d) => !isSameDay(d, clicked))
        : [...current, clicked];
      if (!isControlled) setInternalValue(next);
      (onChange as ((v: Date[]) => void) | undefined)?.(next);
      return;
    }

    if (mode === "range") {
      const current = (activeValue as CalendarRange | undefined) ?? {};
      let next: SelectedCalendarRange;

      if (!current.from || (current.from && current.to)) {
        next = { from: clicked, to: undefined };
      } else {
        const fromTime = clearTime(current.from).getTime();
        const clickTime = clicked.getTime();
        if (clickTime < fromTime) {
          next = { from: clicked, to: current.from };
        } else if (clickTime === fromTime) {
          next = { from: clicked, to: undefined };
        } else {
          next = { from: current.from, to: clicked };
        }
      }

      if (!isControlled) setInternalValue(next);
      (onChange as ((v: SelectedCalendarRange) => void) | undefined)?.(next);
    }
  };

  const handleClear = () => {
    playSound("click", { volume: 0.25 });
    if (mode === "single") {
      if (!isControlled) setInternalValue(undefined);
      (onChange as ((v: Date | undefined) => void) | undefined)?.(undefined);
    } else if (mode === "multiple") {
      if (!isControlled) setInternalValue([]);
      (onChange as ((v: Date[]) => void) | undefined)?.([]);
    } else {
      const empty = { from: undefined, to: undefined };
      if (!isControlled) setInternalValue(empty);
      (onChange as ((v: CalendarRange) => void) | undefined)?.(empty);
    }
  };

  const renderMonthGrid = (monthOffset: number) => {
    const targetDate = new Date(viewYear, viewMonth + monthOffset, 1);
    const y = targetDate.getFullYear();
    const m = targetDate.getMonth();
    const daysInMonth = getDaysInMonth(y, m);
    const firstDayRaw = targetDate.getDay();
    const leadingBlanks = (firstDayRaw - weekStartsOn + 7) % 7;

    const prevMonthDate = new Date(y, m, 0);
    const prevMonthDays = prevMonthDate.getDate();

    const cells: Array<{ date: Date; outside: boolean }> = [];
    for (let i = leadingBlanks - 1; i >= 0; i--) {
      cells.push({
        date: new Date(y, m - 1, prevMonthDays - i),
        outside: true,
      });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ date: new Date(y, m, d), outside: false });
    }
    let nextDay = 1;
    while (cells.length < 42) {
      cells.push({ date: new Date(y, m + 1, nextDay++), outside: true });
    }

    const rangeVal = mode === "range" ? ((activeValue as CalendarRange | undefined) ?? {}) : null;
    const rangeFrom = rangeVal?.from ? clearTime(rangeVal.from) : undefined;
    const rangeToRaw = rangeVal?.to ? clearTime(rangeVal.to) : undefined;
    const previewTo =
      !rangeToRaw && rangeFrom && hoveredDate
        ? clearTime(hoveredDate)
        : rangeToRaw;

    const effectiveStart =
      rangeFrom && previewTo && previewTo.getTime() < rangeFrom.getTime()
        ? previewTo
        : rangeFrom;
    const effectiveEnd =
      rangeFrom && previewTo && previewTo.getTime() < rangeFrom.getTime()
        ? rangeFrom
        : previewTo;

    return (
      <div key={`${y}-${m}`} className="w-full min-w-[260px] flex-1">
        <div
          className={cn(
            "mb-4 flex items-center justify-between px-1",
            classNames?.month_caption,
          )}
        >
          {monthOffset === 0 ? (
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-canvas/70 text-fg transition-transform hover:bg-subtle active:scale-90 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          ) : (
            <span className="h-8 w-8" />
          )}

          <button
            type="button"
            onClick={() => {
              playSound("click", { volume: 0.25 });
              setShowReel((v) => !v);
            }}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold tracking-tight text-fg transition-colors hover:bg-subtle cursor-pointer"
          >
            <span>
              {MONTH_NAMES[m]} {y}
            </span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-fg-muted transition-transform duration-200",
                showReel && "rotate-180",
              )}
            />
          </button>

          {monthOffset === numberOfMonths - 1 ? (
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-canvas/70 text-fg transition-transform hover:bg-subtle active:scale-90 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <span className="h-8 w-8" />
          )}
        </div>

        <div
          style={{
            opacity: gridVisible ? 1 : 0,
            transform: gridVisible
              ? "translateX(0px)"
              : `translateX(${navDir * 14}px)`,
            transition: reduced
              ? "none"
              : gridVisible
                ? "opacity 220ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
          }}
        >
          <div
            className={cn("mb-2 grid grid-cols-7 text-center", classNames?.weekdays)}
          >
            {weekdays.map((wd) => (
              <span
                key={wd}
                className={cn(
                  "py-1 text-[11px] font-medium text-fg-subtle",
                  classNames?.weekday,
                )}
              >
                {wd}
              </span>
            ))}
          </div>

          <div
            className={cn("grid grid-cols-7 gap-y-1", classNames?.grid)}
            onMouseLeave={() => setHoveredDate(null)}
          >
            {cells.map(({ date, outside }, idx) => {
              if (outside && !showOutsideDays) {
                return <div key={`empty-${idx}`} className="h-9 w-full" />;
              }

              const disabled = isDateDisabled(date);
              const isToday = isSameDay(date, today);
              const t = clearTime(date).getTime();

              let isStart = false;
              let isEnd = false;
              let isInRange = false;
              let isSelected = false;

              if (mode === "single") {
                isSelected = isSameDay(date, activeValue as Date | undefined);
              } else if (mode === "multiple") {
                const list = Array.isArray(activeValue) ? activeValue : [];
                isSelected = list.some((d) => isSameDay(d, date));
              } else if (mode === "range") {
                isStart = isSameDay(date, effectiveStart);
                isEnd = isSameDay(date, effectiveEnd);
                isSelected = isStart || isEnd;
                if (effectiveStart && effectiveEnd) {
                  const sT = effectiveStart.getTime();
                  const eT = effectiveEnd.getTime();
                  isInRange = t > sT && t < eT;
                }
              }

              const hasRangeSpan =
                mode === "range" &&
                effectiveStart &&
                effectiveEnd &&
                effectiveStart.getTime() !== effectiveEnd.getTime();

              return (
                <div
                  key={`${date.toISOString()}-${idx}`}
                  className={cn(
                    "relative flex h-9 items-center justify-center",
                    hasRangeSpan && isInRange && "bg-fg/10",
                    hasRangeSpan && isStart && "rounded-l-full bg-fg/10",
                    hasRangeSpan && isEnd && "rounded-r-full bg-fg/10",
                  )}
                >
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => handleSelectDate(date)}
                    onMouseEnter={() => {
                      if (mode === "range" && !disabled) setHoveredDate(date);
                    }}
                    style={{
                      transition: reduced
                        ? "none"
                        : "transform 220ms cubic-bezier(0.34, 1.38, 0.64, 1), background-color 150ms ease, color 150ms ease",
                    }}
                    className={cn(
                      "relative z-10 flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium focus:outline-none",
                      !disabled && !isSelected && "hover:border hover:border-fg/40 cursor-pointer",
                      outside && "text-fg-subtle/50",
                      !outside && !isSelected && "text-fg",
                      isSelected &&
                        cn(
                          "bg-inverse text-fg-inverse font-semibold shadow-sm scale-105",
                          classNames?.day_selected,
                        ),
                      isInRange && classNames?.day_range_middle,
                      isToday && !isSelected && cn("font-bold text-primary", classNames?.day_today),
                      disabled && cn("opacity-30 line-through cursor-not-allowed", classNames?.day_disabled),
                      classNames?.day,
                    )}
                  >
                    {date.getDate()}
                    {isToday && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute bottom-1 h-1 w-1 rounded-full",
                          isSelected ? "bg-fg-inverse" : "bg-primary",
                        )}
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const shouldShowFooter = showFooter ?? mode === "range";

  return (
    <div
      className={cn(
        "w-fit rounded-3xl bg-surface p-5 shadow-[2px_4px_12px_rgba(0,0,0,0.08)] select-none",
        className,
      )}
    >
      {showReel ? (
        <div className="flex min-w-[260px] flex-col items-center justify-between py-1" style={{ minHeight: 306 }}>
          <div className="flex w-full items-center justify-between px-1">
            <span className="h-8 w-8" />
            <button
              type="button"
              onClick={() => {
                playSound("click", { volume: 0.25 });
                setShowReel(false);
              }}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold tracking-tight text-fg transition-colors hover:bg-subtle cursor-pointer"
            >
              <span>
                {MONTH_NAMES[viewMonth]} {viewYear}
              </span>
              <ChevronDown className="h-3.5 w-3.5 rotate-180 text-fg-muted" />
            </button>
            <span className="h-8 w-8" />
          </div>
          <DateReel
            mode="month-year"
            variant="surface"
            value={new Date(viewYear, viewMonth, 1)}
            onScrub={(d) => {
              setViewYear(d.getFullYear());
              setViewMonth(d.getMonth());
            }}
            onChange={(d) => {
              setViewYear(d.getFullYear());
              setViewMonth(d.getMonth());
            }}
          />
          <button
            type="button"
            onClick={() => {
              playSound("click", { volume: 0.25 });
              setShowReel(false);
            }}
            className="rounded-full bg-inverse px-4 py-1.5 text-xs font-medium text-fg-inverse transition-opacity hover:opacity-90 cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <div
          className={cn(
            "flex flex-col gap-6 md:flex-row",
            classNames?.months,
          )}
        >
          {Array.from({ length: numberOfMonths }).map((_, idx) => renderMonthGrid(idx))}
        </div>
      )}

      {shouldShowFooter && (
        <div className="mt-3 flex items-center justify-end pt-2 text-xs">
          <button
            type="button"
            onClick={handleClear}
            className="font-medium text-fg-muted underline underline-offset-4 hover:text-fg cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
};

export default Calendar;
