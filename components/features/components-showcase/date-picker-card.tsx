"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Button } from "@ui/button";
import { Calendar } from "@ui/calendar";
import { Label } from "@ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@ui/popover";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { cn } from "@lib/utils";

export function DatePickerCard() {
  const [singleDate, setSingleDate] = React.useState<Date | undefined>(undefined);
  const [range, setRange] = React.useState<DateRange | undefined>(undefined);

  return (
    <GlassSectionCard
      title="Date Picker (Single & Range)"
      description="Official shadcn/ui Calendar + Popover composition with date-fns formatting."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Single Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !singleDate && "opacity-70"
                )}
              >
                <CalendarIcon className="size-4" />
                {singleDate ? format(singleDate, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={singleDate} onSelect={setSingleDate} />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label>Date Range</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !range?.from && "opacity-70"
                )}
              >
                <CalendarIcon className="size-4" />
                {range?.from
                  ? range.to
                    ? `${format(range.from, "MMM d")} – ${format(range.to, "MMM d, yyyy")}`
                    : format(range.from, "PPP")
                  : "Pick a date range"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </GlassSectionCard>
  );
}
