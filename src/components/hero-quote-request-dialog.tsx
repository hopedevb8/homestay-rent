"use client";

import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { AppModal } from "@/components/ui/app-modal";
import { ApiRequestError } from "@/lib/client-api";
import type { Locale } from "@/lib/i18n";
import {
  useCreateQuoteRequestMutation,
  type QuoteRequestPayload,
} from "@/lib/query-hooks";

type QuoteSummary = {
  location: string;
  dateLabel: string;
  guestsLabel: string;
  guestCount: number;
  checkIn: string;
  checkOut: string;
};

export function HeroQuoteRequestDialog({
  locale,
  open,
  summary,
  onClose,
  onSuccess,
}: {
  locale: Locale;
  open: boolean;
  summary: QuoteSummary;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const t = useTranslations("HeroBookingForm");
  const quoteMutation = useCreateQuoteRequestMutation(locale);
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const payload: QuoteRequestPayload = {
      location: summary.location,
      checkIn: summary.checkIn,
      checkOut: summary.checkOut,
      guests: summary.guestCount,
      guestPhone: phone.trim(),
      notes: notes.trim() || undefined,
    };

    try {
      await quoteMutation.mutateAsync(payload);
      setPhone("");
      setNotes("");
      onSuccess();
    } catch (error) {
      setErrorMessage(
        error instanceof ApiRequestError ? error.message : t("quoteErrorFallback"),
      );
    }
  }

  return (
    <AppModal onClose={onClose} open={open} title={t("quoteTitle")}>
      <p className="text-[0.95rem] leading-7 text-[#5f5953]">
        {t("quoteCopy")}
      </p>

      <div className="mt-5 rounded-[22px] bg-[#faf6f1] p-4">
        <div className="grid gap-3 text-[0.9rem] text-[#3f3a35]">
          <SummaryRow label={t("locationSummary")} value={summary.location} />
          <SummaryRow label={t("datesSummary")} value={summary.dateLabel} />
          <SummaryRow label={t("guestsSummary")} value={summary.guestsLabel} />
        </div>
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
            {t("phoneLabel")}
          </span>
          <input
            className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
            inputMode="tel"
            onChange={(event) => setPhone(event.target.value)}
            placeholder={t("phonePlaceholder")}
            required
            type="tel"
            value={phone}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
            {t("notesLabel")}
          </span>
          <textarea
            className="min-h-[110px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 py-3 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
            onChange={(event) => setNotes(event.target.value)}
            placeholder={t("notesPlaceholder")}
            value={notes}
          />
        </label>

        {errorMessage ? (
          <div className="rounded-[18px] border border-[#f0c6c6] bg-[#fff5f5] px-4 py-3 text-[0.88rem] text-[#a33a3a]">
            {errorMessage}
          </div>
        ) : null}

        <button
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#fdbb30] px-5 text-[0.96rem] font-medium text-[#1d1d1d] shadow-[0_16px_30px_rgba(253,187,48,0.24)] transition hover:bg-[#f0b12c] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={quoteMutation.isPending}
          type="submit"
        >
          {quoteMutation.isPending ? (
            <LoaderCircle className="h-4.5 w-4.5 animate-spin" />
          ) : null}
          <span>
            {quoteMutation.isPending
              ? t("quoteSubmitting")
              : t("quoteButton")}
          </span>
        </button>
      </form>
    </AppModal>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-[#8a847d]">{label}</span>
      <span className="text-right font-medium text-[#1d1d1d]">{value}</span>
    </div>
  );
}
