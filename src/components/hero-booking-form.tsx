"use client";

import { Popover } from "@base-ui/react/popover";
import { differenceInCalendarDays, format } from "date-fns";
import { enUS, vi as viLocale } from "date-fns/locale";
import {
  CalendarDays,
  Check,
  ChevronDown,
  LoaderCircle,
  MapPin,
  Users,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { LoginRequiredDialog } from "@/components/auth/login-required-dialog";
import { HeroQuoteRequestDialog } from "@/components/hero-quote-request-dialog";
import { Calendar } from "@/components/ui/calendar";
import type { HomePageContent } from "@/lib/plum-guide-content";
import type { Locale } from "@/lib/i18n";
import { useAuthSessionQuery } from "@/lib/query-hooks";
import { cn } from "@/lib/utils";

type HeroContent = HomePageContent["hero"];

function getDateLocale(locale: Locale) {
  return locale === "vi" ? viLocale : enUS;
}

function formatRangeLabel(
  range: DateRange | undefined,
  locale: Locale,
  placeholder: string,
) {
  if (!range?.from) {
    return placeholder;
  }

  const dateLocale = getDateLocale(locale);

  if (!range.to) {
    return format(
      range.from,
      locale === "vi" ? "dd MMM yyyy" : "MMM dd, yyyy",
      { locale: dateLocale },
    );
  }

  return `${format(range.from, "dd MMM", { locale: dateLocale })} - ${format(
    range.to,
    locale === "vi" ? "dd MMM yyyy" : "MMM dd, yyyy",
    { locale: dateLocale },
  )}`;
}

function formatStayLength(range: DateRange | undefined, locale: Locale) {
  if (!range?.from) {
    return locale === "vi" ? "Chọn ngày nhận và trả phòng" : "Pick check-in and check-out";
  }

  if (!range.to) {
    return locale === "vi" ? "Ở theo giờ trong ngày" : "Same-day hourly stay";
  }

  const nights = differenceInCalendarDays(range.to, range.from);

  if (nights <= 0) {
    return locale === "vi" ? "Ở trong ngày" : "Same-day stay";
  }

  return locale === "vi" ? `${nights} đêm lưu trú` : `${nights} night stay`;
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="mb-1 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[#9f8f80]">
      {children}
    </span>
  );
}

function parseGuestCount(value: string) {
  const matchedNumber = value.match(/\d+/);
  return matchedNumber ? Number.parseInt(matchedNumber[0], 10) : 1;
}

function HeroSelectField({
  icon,
  label,
  value,
  options,
  open,
  onOpenChange,
  onSelect,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  options: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (value: string) => void;
}) {
  return (
    <Popover.Root onOpenChange={onOpenChange} open={open}>
      <div className="relative rounded-[20px] border border-[#eee6df] bg-white px-4 py-3.5 transition hover:border-[#e2d5c9] min-[1440px]:h-[76px] min-[1440px]:rounded-none min-[1440px]:border-0 min-[1440px]:border-r min-[1440px]:border-[#ebe4dd] min-[1440px]:bg-transparent min-[1440px]:px-5 min-[1440px]:py-0">
        <div className="flex h-full items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5ede5] text-[#866010] min-[1440px]:h-9 min-[1440px]:w-9">
            {icon}
          </span>
          <div className="min-w-0 flex-1">
            <FieldLabel>{label}</FieldLabel>
            <Popover.Trigger
              aria-label={label}
              className="flex w-full items-center justify-between gap-3 text-left outline-none"
            >
              <span className="truncate text-[0.98rem] font-medium text-[#1d1d1d]">
                {value}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#8d8175]" />
            </Popover.Trigger>
          </div>
        </div>
      </div>

      <Popover.Portal>
        <Popover.Positioner align="start" className="z-50" sideOffset={10}>
          <Popover.Popup className="w-[min(92vw,24rem)] rounded-[28px] border border-[#e4dbd3] bg-white p-3 shadow-[0_28px_70px_rgba(0,0,0,0.24)] outline-none">
            <div className="rounded-[20px] bg-[#faf6f1] px-4 py-3">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#96887a]">
                {label}
              </p>
              <p className="mt-2 text-[0.98rem] font-medium text-[#1d1d1d]">
                {value}
              </p>
            </div>
            <div className="mt-3 max-h-[18rem] overflow-y-auto">
              {options.map((option) => {
                const isSelected = option === value;

                return (
                  <button
                    key={option}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-[18px] px-4 py-3 text-left text-[0.94rem] transition",
                      isSelected
                        ? "bg-[#f7f0e7] text-[#1d1d1d]"
                        : "text-[#4e4944] hover:bg-[#faf6f1]",
                    )}
                    onClick={() => {
                      onSelect(option);
                      onOpenChange(false);
                    }}
                    type="button"
                  >
                    <span>{option}</span>
                    <span
                      className={cn(
                        "inline-flex h-5 w-5 items-center justify-center rounded-full border",
                        isSelected
                          ? "border-[#d7b063] bg-[#fdbb30] text-[#1d1d1d]"
                          : "border-[#e6ddd5] bg-white text-transparent",
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                  </button>
                );
              })}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function HeroBookingForm({ hero }: { hero: HeroContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("HeroBookingForm");
  const sessionQuery = useAuthSessionQuery(locale);
  const [selectedLocation, setSelectedLocation] = useState(
    hero.locationOptions[0] ?? "",
  );
  const [selectedGuests, setSelectedGuests] = useState(hero.guestOptions[0] ?? "");
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>();
  const [locationOpen, setLocationOpen] = useState(false);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [quoteDialogOpen, setQuoteDialogOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleRequestPricing() {
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!selectedRange?.from) {
      setErrorMessage(t("selectDatesError"));
      return;
    }

    if (!sessionQuery.data?.authenticated) {
      setLoginDialogOpen(true);
      return;
    }

    setQuoteDialogOpen(true);
  }

  return (
    <>
      <div className="relative overflow-hidden rounded-[26px] border border-white/70 bg-[#fbf8f5]/95 shadow-[0_18px_48px_rgba(0,0,0,0.16)] backdrop-blur md:rounded-[20px] md:border-[#e4dbd3] md:bg-white/96 md:shadow-[0_22px_54px_rgba(0,0,0,0.2)]">
        <div className="grid gap-2.5 p-2.5 min-[1440px]:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] min-[1440px]:gap-0 min-[1440px]:p-0">
          <HeroSelectField
            icon={<MapPin className="h-4 w-4" />}
            label={hero.locationLabel}
            onOpenChange={setLocationOpen}
            onSelect={setSelectedLocation}
            open={locationOpen}
            options={hero.locationOptions}
            value={selectedLocation}
          />

          <Popover.Root onOpenChange={setCalendarOpen} open={calendarOpen}>
            <div className="relative rounded-[20px] border border-[#eee6df] bg-white px-4 py-3.5 transition hover:border-[#e2d5c9] min-[1440px]:h-[76px] min-[1440px]:rounded-none min-[1440px]:border-0 min-[1440px]:border-r min-[1440px]:border-[#ebe4dd] min-[1440px]:bg-transparent min-[1440px]:px-5 min-[1440px]:py-0">
              <div className="flex h-full items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5ede5] text-[#866010] min-[1440px]:h-9 min-[1440px]:w-9">
                  <CalendarDays className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <FieldLabel>{hero.datesLabel}</FieldLabel>
                  <Popover.Trigger
                    aria-label={hero.datesLabel}
                    className="flex w-full items-center justify-between gap-3 text-left outline-none"
                  >
                    <span
                      className={cn(
                        "truncate text-[0.98rem] font-medium",
                        selectedRange?.from ? "text-[#1d1d1d]" : "text-[#7c756e]",
                      )}
                    >
                      {formatRangeLabel(selectedRange, locale, hero.datePlaceholder)}
                    </span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#8d8175]" />
                  </Popover.Trigger>
                </div>
              </div>
            </div>

            <Popover.Portal>
              <Popover.Positioner align="start" className="z-50" sideOffset={10}>
                <Popover.Popup className="w-[min(92vw,20rem)] rounded-[28px] border border-[#e4dbd3] bg-white p-4 shadow-[0_28px_70px_rgba(0,0,0,0.24)] outline-none">
                  <div className="rounded-[20px] bg-[#faf6f1] px-4 py-3">
                    <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#96887a]">
                      {hero.datesLabel}
                    </p>
                    <p className="mt-2 text-[0.98rem] font-medium text-[#1d1d1d]">
                      {formatStayLength(selectedRange, locale)}
                    </p>
                  </div>
                  <Calendar
                    className="mx-auto mt-3"
                    disabled={{ before: new Date() }}
                    locale={getDateLocale(locale)}
                    mode="range"
                    onSelect={(range) => {
                      setSelectedRange(range);

                      if (range?.from && range.to) {
                        setCalendarOpen(false);
                      }
                    }}
                    selected={selectedRange}
                  />
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>

          <HeroSelectField
            icon={<Users className="h-4 w-4" />}
            label={hero.guestsLabel}
            onOpenChange={setGuestsOpen}
            onSelect={setSelectedGuests}
            open={guestsOpen}
            options={hero.guestOptions}
            value={selectedGuests}
          />

          <button
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#fdbb30] px-6 text-[15px] font-medium text-[#1d1d1d] shadow-[0_10px_24px_rgba(253,187,48,0.26)] transition hover:bg-[#ffd16e] min-[1440px]:m-2.5 min-[1440px]:h-[56px] min-[1440px]:min-w-[168px] min-[1440px]:px-7"
            onClick={handleRequestPricing}
            type="button"
          >
            {sessionQuery.isPending ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : null}
            <span>{hero.ctaLabel}</span>
          </button>
        </div>
        {errorMessage || successMessage ? (
          <div className="border-t border-[#ebe4dd] px-4 py-3 min-[1440px]:px-5">
            {errorMessage ? (
              <p className="text-[0.88rem] text-[#a33a3a]">{errorMessage}</p>
            ) : null}
            {successMessage ? (
              <p className="text-[0.88rem] text-[#276837]">{successMessage}</p>
            ) : null}
          </div>
        ) : null}
      </div>

      <LoginRequiredDialog
        locale={locale}
        onClose={() => setLoginDialogOpen(false)}
        onSuccess={() => {
          setLoginDialogOpen(false);
          setQuoteDialogOpen(true);
        }}
        open={loginDialogOpen}
      />

      <HeroQuoteRequestDialog
        locale={locale}
        onClose={() => setQuoteDialogOpen(false)}
        onSuccess={() => {
          setQuoteDialogOpen(false);
          setSuccessMessage(t("quoteSuccess"));
        }}
        open={quoteDialogOpen}
        summary={{
          location: selectedLocation,
          dateLabel: formatRangeLabel(selectedRange, locale, hero.datePlaceholder),
          guestsLabel: selectedGuests,
          guestCount: parseGuestCount(selectedGuests),
          checkIn: selectedRange?.from?.toISOString() ?? "",
          checkOut:
            selectedRange?.to?.toISOString() ??
            selectedRange?.from?.toISOString() ??
            "",
        }}
      />
    </>
  );
}
