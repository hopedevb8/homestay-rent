"use client";

import { format } from "date-fns";
import { enUS, vi as viLocale } from "date-fns/locale";
import { ChevronDown, LoaderCircle, PhoneCall } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ApiRequestError } from "@/lib/client-api";
import type { Locale } from "@/lib/i18n";
import {
  useManagedQuoteRequestsQuery,
  useUpdateQuoteRequestStatusMutation,
  type QuoteRequestRecord,
} from "@/lib/query-hooks";

function getDateLocale(locale: Locale) {
  return locale === "vi" ? viLocale : enUS;
}

function formatDate(value: string, locale: Locale, pattern: string) {
  return format(new Date(value), pattern, {
    locale: getDateLocale(locale),
  });
}

function QuoteRequestStatusBadge({
  status,
}: {
  status: QuoteRequestRecord["status"];
}) {
  const className =
    status === "CONTACTED"
      ? "bg-[#eef9ea] text-[#276837]"
      : status === "CLOSED"
        ? "bg-[#f2ece8] text-[#6f6258]"
        : "bg-[#fff5df] text-[#8a5b00]";

  return (
    <span
      className={`rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.16em] ${className}`}
    >
      {status}
    </span>
  );
}

export function AdminQuoteRequestsPanel({
  locale,
  enabled,
}: {
  locale: Locale;
  enabled: boolean;
}) {
  const t = useTranslations("AdminPage");
  const [isOpen, setIsOpen] = useState(false);
  const [openItemIds, setOpenItemIds] = useState<string[]>([]);
  const quoteRequestsQuery = useManagedQuoteRequestsQuery(locale, enabled);
  const updateStatusMutation = useUpdateQuoteRequestStatusMutation(locale);
  const items = quoteRequestsQuery.data ?? [];

  function toggleItem(itemId: string) {
    setOpenItemIds((current) =>
      current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId],
    );
  }

  async function handleToggleContacted(item: QuoteRequestRecord) {
    try {
      await updateStatusMutation.mutateAsync({
        id: item.id,
        status: item.status === "CONTACTED" ? "NEW" : "CONTACTED",
      });
    } catch (error) {
      window.alert(
        error instanceof ApiRequestError
          ? error.message
          : t("quoteStatusError"),
      );
    }
  }

  return (
    <section className="mt-8">
      <div className="rounded-[30px] border border-[#e7dfd8] bg-white p-6 shadow-[0_20px_60px_rgba(24,24,24,0.08)] sm:p-8">
        <button
          className="flex w-full items-center justify-between gap-4 text-left"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          <div>
            <p className="text-[0.78rem] uppercase tracking-[0.18em] text-[#8a847d]">
              {t("quoteRequestsEyebrow")}
            </p>
            <h2 className="mt-3 font-serif text-[2rem] leading-[0.95] text-[#1d1d1d]">
              {t("quoteRequestsTitle")}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-[#ece5de] bg-[#fcfaf7] px-4 py-2 text-[0.84rem] text-[#5f5953]">
              {items.length} {t("quoteRequestsCount")}
            </div>
            {quoteRequestsQuery.isPending ? (
              <LoaderCircle className="h-5 w-5 animate-spin text-[#866010]" />
            ) : null}
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ece5de] bg-[#fcfaf7] text-[#5f5953]">
              <ChevronDown
                className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`}
              />
            </span>
          </div>
        </button>

        {isOpen ? (
          <div className="mt-6 space-y-4 border-t border-[#ede6df] pt-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-[24px] border border-[#ece5de] bg-[#fcfaf7] p-5"
              >
                <button
                  className="flex w-full items-start justify-between gap-4 text-left"
                  onClick={() => toggleItem(item.id)}
                  type="button"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <QuoteRequestStatusBadge status={item.status} />
                      <span className="text-[0.8rem] uppercase tracking-[0.16em] text-[#8a847d]">
                        {formatDate(
                          item.createdAt,
                          locale,
                          locale === "vi" ? "dd MMM yyyy, HH:mm" : "MMM dd, yyyy, HH:mm",
                        )}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-[1.5rem] leading-[1] text-[#1d1d1d]">
                      {item.guestName}
                    </h3>
                    <p className="mt-2 truncate text-[0.94rem] text-[#5f5b57]">
                      {item.guestEmail}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <div className="hidden rounded-[20px] border border-[#e6ddd5] bg-white px-4 py-3 text-[0.92rem] text-[#1d1d1d] md:block">
                      <span className="inline-flex items-center gap-2 font-medium">
                        <PhoneCall className="h-4 w-4 text-[#866010]" />
                        {item.guestPhone}
                      </span>
                    </div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ece5de] bg-white text-[#5f5953]">
                      <ChevronDown
                        className={`h-4 w-4 transition ${
                          openItemIds.includes(item.id) ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {openItemIds.includes(item.id) ? (
                  <>
                    <div className="mt-5 grid gap-3 text-[0.92rem] text-[#4e4944] md:grid-cols-3">
                      <InfoChip label={t("quoteLocation")} value={item.location} />
                      <InfoChip
                        label={t("quoteDates")}
                        value={`${formatDate(item.checkIn, locale, "dd/MM/yyyy")} - ${formatDate(item.checkOut, locale, "dd/MM/yyyy")}`}
                      />
                      <InfoChip
                        label={t("quoteGuests")}
                        value={`${item.guests} ${t("guestsChip")}`}
                      />
                    </div>

                    <div className="mt-4 rounded-[18px] border border-[#e6ddd5] bg-white px-4 py-3 text-[0.92rem] text-[#1d1d1d] md:hidden">
                      <span className="inline-flex items-center gap-2 font-medium">
                        <PhoneCall className="h-4 w-4 text-[#866010]" />
                        {item.guestPhone}
                      </span>
                    </div>

                    {item.notes ? (
                      <div className="mt-4 rounded-[18px] border border-[#eee4da] bg-white px-4 py-3 text-[0.92rem] leading-7 text-[#5f5953]">
                        <p className="mb-1 text-[0.76rem] uppercase tracking-[0.16em] text-[#8a847d]">
                          {t("quoteNotes")}
                        </p>
                        <p>{item.notes}</p>
                      </div>
                    ) : null}

                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        className="rounded-full border border-[#ddd5cf] bg-white px-4 py-2.5 text-[0.88rem] font-medium text-[#1d1d1d] transition hover:bg-[#fff] disabled:cursor-not-allowed disabled:opacity-70"
                        disabled={updateStatusMutation.isPending}
                        onClick={() => handleToggleContacted(item)}
                        type="button"
                      >
                        {item.status === "CONTACTED"
                          ? t("quoteMarkAsNew")
                          : t("quoteMarkAsContacted")}
                      </button>
                    </div>
                  </>
                ) : null}
              </article>
            ))}

            {!quoteRequestsQuery.isPending && !items.length ? (
              <div className="rounded-[24px] border border-dashed border-[#ddd5cf] bg-[#fcfaf7] px-5 py-8 text-center text-[0.95rem] text-[#5f5953]">
                {t("quoteRequestsEmpty")}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function InfoChip({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[18px] border border-[#e6ddd5] bg-white px-4 py-3">
      <p className="text-[0.72rem] uppercase tracking-[0.16em] text-[#8a847d]">
        {label}
      </p>
      <p className="mt-2 font-medium text-[#1d1d1d]">{value}</p>
    </div>
  );
}
