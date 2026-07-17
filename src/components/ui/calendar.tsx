"use client";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import {
  DayFlag,
  DayPicker,
  SelectionState,
  UI,
  getDefaultClassNames,
  type ChevronProps,
  type DayPickerProps,
} from "react-day-picker";
import { cn } from "@/lib/utils";

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: DayPickerProps) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      className={cn("p-3", className)}
      classNames={{
        [UI.Root]: cn("w-fit", defaultClassNames[UI.Root]),
        [UI.Months]: "flex flex-col gap-4",
        [UI.Month]: "space-y-4",
        [UI.MonthCaption]: "relative flex items-center justify-center pt-1",
        [UI.CaptionLabel]: "text-sm font-medium text-[#1d1d1d]",
        [UI.Nav]: "flex items-center gap-1",
        [UI.PreviousMonthButton]:
          "absolute left-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e8e1da] text-[#1d1d1d] transition hover:bg-[#f7f3ef]",
        [UI.NextMonthButton]:
          "absolute right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e8e1da] text-[#1d1d1d] transition hover:bg-[#f7f3ef]",
        [UI.MonthGrid]: "w-full border-collapse",
        [UI.Weekdays]: "flex",
        [UI.Weekday]:
          "w-9 text-center text-[0.72rem] font-medium text-[#9b8f84]",
        [UI.Weeks]: "mt-2 flex flex-col gap-1",
        [UI.Week]: "flex w-full",
        [UI.Day]: "h-9 w-9 p-0 text-center",
        [UI.DayButton]:
          "h-9 w-9  text-[0.92rem] text-[#1d1d1d] transition hover:bg-[#f7f3ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdbb30]",
        [DayFlag.today]: "font-semibold text-[#866010]",
        [DayFlag.outside]: "text-[#c5b9ae] opacity-70",
        [DayFlag.disabled]: "text-[#d6cdc4] opacity-50",
        [SelectionState.selected]:
          "bg-[#f5ede5] text-white hover:bg-[#f5ede5] hover:text-white",
        [SelectionState.range_start]:
          "bg-[#f5ede5] text-white hover:bg-[#f5ede5] hover:text-white",
        [SelectionState.range_end]:
          "bg-[#f5ede5] text-white hover:bg-[#f5ede5] hover:text-white",
        [SelectionState.range_middle]:
          "rounded-none bg-[#f8e8c3] text-[#1d1d1d] hover:bg-[#f8e8c3]",
        ...classNames,
      }}
      components={{
        Chevron: ({
          className: iconClassName,
          orientation = "right",
          ...iconProps
        }: ChevronProps) => {
          if (orientation === "left") {
            return <ChevronLeft className={cn("h-4 w-4", iconClassName)} {...iconProps} />;
          }

          if (orientation === "down") {
            return <ChevronDown className={cn("h-4 w-4", iconClassName)} {...iconProps} />;
          }

          return <ChevronRight className={cn("h-4 w-4", iconClassName)} {...iconProps} />;
        },
      }}
      showOutsideDays={showOutsideDays}
      {...props}
    />
  );
}
