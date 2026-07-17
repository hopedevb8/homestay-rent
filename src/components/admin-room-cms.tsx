"use client";

import NextLink from "next/link";
import { LoaderCircle, PencilLine, Plus, Save, ShieldAlert, Trash2, Upload } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { AdminQuoteRequestsPanel } from "@/components/admin-quote-requests-panel";
import { AuthStatusButton } from "@/components/auth-status-button";
import { LocaleSwitch } from "@/components/locale-switch";
import { TunzWordmark } from "@/components/tunz-wordmark";
import { ApiRequestError } from "@/lib/client-api";
import type { Locale } from "@/lib/i18n";
import { getLocalePath } from "@/lib/locale-path";
import {
  useAuthSessionQuery,
  useCreateManagedRoomMutation,
  useDeleteManagedRoomMutation,
  useManagedRoomsQuery,
  useUpdateManagedRoomMutation,
  type ManagedRoomPayload,
  useUploadRoomImageMutation,
} from "@/lib/query-hooks";
import type { ApiRoom } from "@/lib/rooms-api";
import { cn } from "@/lib/utils";

type RoomStatus = ApiRoom["status"];

type RoomImageForm = {
  url: string;
  alt: string;
};

type RoomAmenityForm = {
  slug: string;
  name: string;
};

type RoomFormState = {
  slug: string;
  name: string;
  building: string;
  shortDescription: string;
  description: string;
  basePrice: string;
  currency: string;
  maxGuests: string;
  bedrooms: string;
  bathrooms: string;
  areaSquareMeters: string;
  status: RoomStatus;
  images: RoomImageForm[];
  amenities: RoomAmenityForm[];
};

const roomStatuses: RoomStatus[] = ["DRAFT", "PUBLISHED", "ARCHIVED"];

function canManageRooms(role?: string | null) {
  return role === "ADMIN" || role === "HOST";
}

function createEmptyRoomForm(): RoomFormState {
  return {
    slug: "",
    name: "",
    building: "",
    shortDescription: "",
    description: "",
    basePrice: "650000",
    currency: "VND",
    maxGuests: "2",
    bedrooms: "1",
    bathrooms: "1",
    areaSquareMeters: "",
    status: "DRAFT",
    images: [{ url: "", alt: "" }],
    amenities: [{ slug: "", name: "" }],
  };
}

function mapRoomToFormState(room: ApiRoom): RoomFormState {
  return {
    slug: room.slug,
    name: room.name,
    building: room.building ?? "",
    shortDescription: room.shortDescription,
    description: room.description,
    basePrice: String(room.basePrice),
    currency: room.currency,
    maxGuests: String(room.maxGuests),
    bedrooms: String(room.bedrooms),
    bathrooms: String(room.bathrooms),
    areaSquareMeters: room.areaSquareMeters ? String(room.areaSquareMeters) : "",
    status: room.status,
    images:
      room.images.length > 0
        ? room.images.map((image) => ({
            url: image.url,
            alt: image.alt ?? "",
          }))
        : [{ url: "", alt: "" }],
    amenities:
      room.amenities.length > 0
        ? room.amenities.map((amenity) => ({
            slug: amenity.slug,
            name: amenity.name,
          }))
        : [{ slug: "", name: "" }],
  };
}

function buildRoomPayload(form: RoomFormState): ManagedRoomPayload {
  return {
    slug: form.slug.trim(),
    name: form.name.trim(),
    building: form.building.trim() || null,
    shortDescription: form.shortDescription.trim(),
    description: form.description.trim(),
    basePrice: Number(form.basePrice),
    currency: form.currency.trim().toUpperCase() || "VND",
    maxGuests: Number(form.maxGuests),
    bedrooms: Number(form.bedrooms),
    bathrooms: Number(form.bathrooms),
    areaSquareMeters: form.areaSquareMeters.trim()
      ? Number(form.areaSquareMeters)
      : null,
    status: form.status,
    images: form.images
      .map((image, index) => ({
        url: image.url.trim(),
        alt: image.alt.trim() || undefined,
        sortOrder: index,
      }))
      .filter((image) => image.url),
    amenities: form.amenities
      .map((amenity, index) => ({
        slug: amenity.slug.trim().toLowerCase(),
        name: amenity.name.trim(),
        sortOrder: index,
      }))
      .filter((amenity) => amenity.slug && amenity.name),
  };
}

function RoomStatusBadge({
  status,
  className,
}: {
  status: RoomStatus;
  className?: string;
}) {
  const statusClassName =
    status === "PUBLISHED"
      ? "bg-[#eef9ea] text-[#276837]"
      : status === "ARCHIVED"
        ? "bg-[#f2ece8] text-[#6f6258]"
        : "bg-[#fff5df] text-[#8a5b00]";

  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-[0.72rem] font-medium uppercase tracking-[0.16em]",
        statusClassName,
        className,
      )}
    >
      {status}
    </span>
  );
}

export function AdminRoomCms({ locale }: { locale?: Locale }) {
  const currentLocale = useLocale() as Locale;
  const activeLocale = locale ?? currentLocale;
  const t = useTranslations("AdminPage");
  const sessionQuery = useAuthSessionQuery(activeLocale);
  const isManager = canManageRooms(sessionQuery.data?.user?.role);
  const roomsQuery = useManagedRoomsQuery(activeLocale, Boolean(sessionQuery.data?.authenticated && isManager));
  const createMutation = useCreateManagedRoomMutation(activeLocale);
  const updateMutation = useUpdateManagedRoomMutation(activeLocale);
  const deleteMutation = useDeleteManagedRoomMutation(activeLocale);
  const uploadImageMutation = useUploadRoomImageMutation(activeLocale);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [uploadingImageIndex, setUploadingImageIndex] = useState<number | null>(null);
  const [form, setForm] = useState<RoomFormState>(createEmptyRoomForm);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const homeHref = getLocalePath(activeLocale, "/");
  const adminHref = getLocalePath(activeLocale, "/admin");
  const loginHref = `${getLocalePath(activeLocale, "/login")}?next=${encodeURIComponent(adminHref)}`;

  const rooms = useMemo(() => roomsQuery.data ?? [], [roomsQuery.data]);
  function resetToCreateMode() {
    setSelectedRoomId(null);
    setForm(createEmptyRoomForm());
    setFeedbackMessage(null);
    setErrorMessage(null);
  }

  function updateFormField<Key extends keyof RoomFormState>(
    key: Key,
    value: RoomFormState[Key],
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function updateImage(index: number, key: keyof RoomImageForm, value: string) {
    setForm((current) => ({
      ...current,
      images: current.images.map((image, imageIndex) =>
        imageIndex === index ? { ...image, [key]: value } : image,
      ),
    }));
  }

  function updateAmenity(index: number, key: keyof RoomAmenityForm, value: string) {
    setForm((current) => ({
      ...current,
      amenities: current.amenities.map((amenity, amenityIndex) =>
        amenityIndex === index ? { ...amenity, [key]: value } : amenity,
      ),
    }));
  }

  function addImageRow() {
    setForm((current) => ({
      ...current,
      images: [...current.images, { url: "", alt: "" }],
    }));
  }

  function addAmenityRow() {
    setForm((current) => ({
      ...current,
      amenities: [...current.amenities, { slug: "", name: "" }],
    }));
  }

  function removeImageRow(index: number) {
    setForm((current) => ({
      ...current,
      images:
        current.images.length === 1
          ? [{ url: "", alt: "" }]
          : current.images.filter((_, imageIndex) => imageIndex !== index),
    }));
  }

  function removeAmenityRow(index: number) {
    setForm((current) => ({
      ...current,
      amenities:
        current.amenities.length === 1
          ? [{ slug: "", name: "" }]
          : current.amenities.filter((_, amenityIndex) => amenityIndex !== index),
    }));
  }

  async function handleImageFileChange(
    index: number,
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setErrorMessage(null);
    setFeedbackMessage(null);
    setUploadingImageIndex(index);

    try {
      const uploaded = await uploadImageMutation.mutateAsync(file);

      setForm((current) => ({
        ...current,
        images: current.images.map((image, imageIndex) =>
          imageIndex === index
            ? {
                url: uploaded.url,
                alt: image.alt || `${current.name || current.slug || "Room"} image ${index + 1}`,
              }
            : image,
        ),
      }));
      setFeedbackMessage(t("uploadSuccess"));
    } catch (error) {
      setErrorMessage(
        error instanceof ApiRequestError ? error.message : t("uploadErrorFallback"),
      );
    } finally {
      setUploadingImageIndex(null);
      event.target.value = "";
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFeedbackMessage(null);

    try {
      const payload = buildRoomPayload(form);
      const result = selectedRoomId
        ? await updateMutation.mutateAsync({ id: selectedRoomId, payload })
        : await createMutation.mutateAsync(payload);

      setSelectedRoomId(result.id);
      setForm(mapRoomToFormState(result));
      setFeedbackMessage(selectedRoomId ? t("updatedSuccess") : t("createdSuccess"));
    } catch (error) {
      setErrorMessage(
        error instanceof ApiRequestError ? error.message : t("saveErrorFallback"),
      );
    }
  }

  async function handleDelete(roomId: string) {
    const confirmed = window.confirm(t("deleteConfirm"));

    if (!confirmed) {
      return;
    }

    setErrorMessage(null);
    setFeedbackMessage(null);

    try {
      await deleteMutation.mutateAsync(roomId);

      if (selectedRoomId === roomId) {
        resetToCreateMode();
      }

      setFeedbackMessage(t("deletedSuccess"));
    } catch (error) {
      setErrorMessage(
        error instanceof ApiRequestError ? error.message : t("deleteErrorFallback"),
      );
    }
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;
  const stats = useMemo(
    () => ({
      total: rooms.length,
      published: rooms.filter((room) => room.status === "PUBLISHED").length,
      draft: rooms.filter((room) => room.status === "DRAFT").length,
    }),
    [rooms],
  );

  if (sessionQuery.isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f3ef] px-4">
        <div className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[0.95rem] text-[#4e4944] shadow-sm">
          <LoaderCircle className="h-4 w-4 animate-spin" />
          <span>{t("loadingSession")}</span>
        </div>
      </main>
    );
  }

  if (!sessionQuery.data?.authenticated) {
    return (
      <main className="min-h-screen bg-[#f7f3ef] px-4 py-10 sm:px-6 md:px-8">
        <div className="plum-container">
          <div className="rounded-[30px] border border-[#e7dfd8] bg-white p-8 shadow-[0_20px_60px_rgba(24,24,24,0.08)]">
            <h1 className="font-serif text-[2.4rem] leading-none text-[#1d1d1d]">
              {t("loginRequiredTitle")}
            </h1>
            <p className="mt-4 max-w-[38rem] text-[1rem] leading-8 text-[#4e4944]">
              {t("loginRequiredCopy")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <NextLink
                className="rounded-full bg-[#1d1d1d] px-5 py-3 text-[0.94rem] font-medium text-white transition hover:bg-[#33312e]"
                href={loginHref}
              >
                {t("loginCta")}
              </NextLink>
              <NextLink
                className="rounded-full border border-[#ddd5cf] bg-white px-5 py-3 text-[0.94rem] font-medium text-[#1d1d1d] transition hover:bg-[#fcfaf7]"
                href={homeHref}
              >
                {t("backHome")}
              </NextLink>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!isManager) {
    return (
      <main className="min-h-screen bg-[#f7f3ef] px-4 py-10 sm:px-6 md:px-8">
        <div className="plum-container">
          <div className="rounded-[30px] border border-[#e7dfd8] bg-white p-8 shadow-[0_20px_60px_rgba(24,24,24,0.08)]">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#fff5df] text-[#8a5b00]">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h1 className="mt-6 font-serif text-[2.4rem] leading-none text-[#1d1d1d]">
              {t("forbiddenTitle")}
            </h1>
            <p className="mt-4 max-w-[38rem] text-[1rem] leading-8 text-[#4e4944]">
              {t("forbiddenCopy")}
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f3ef] pb-12">
      <section className="border-b border-[#ece5de] bg-white/92 backdrop-blur">
        <div className="plum-container px-4 py-4 sm:px-6 md:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <TunzWordmark
                className="text-[#1d1d1d]"
                href={homeHref}
                subtitleClassName="text-[0.68rem] text-[#7b746d]"
                titleClassName="text-[1.7rem] sm:text-[2rem]"
              />
              <div className="hidden rounded-full border border-[#e6ddd5] bg-[#fcfaf7] px-4 py-2 text-[0.82rem] uppercase tracking-[0.18em] text-[#866010] md:inline-flex">
                {t("eyebrow")}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <LocaleSwitch href="/admin" locale={activeLocale} />
              <AuthStatusButton locale={activeLocale} />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 md:px-8 md:py-10">
        <div className="plum-container">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[26px] border border-[#e5ddd6] bg-white p-5 shadow-[0_14px_30px_rgba(16,16,16,0.05)]">
              <p className="text-[0.76rem] uppercase tracking-[0.16em] text-[#8a847d]">
                {t("statsTotal")}
              </p>
              <p className="mt-3 font-serif text-[2.3rem] leading-none text-[#1d1d1d]">
                {stats.total}
              </p>
            </div>
            <div className="rounded-[26px] border border-[#e5ddd6] bg-white p-5 shadow-[0_14px_30px_rgba(16,16,16,0.05)]">
              <p className="text-[0.76rem] uppercase tracking-[0.16em] text-[#8a847d]">
                {t("statsPublished")}
              </p>
              <p className="mt-3 font-serif text-[2.3rem] leading-none text-[#1d1d1d]">
                {stats.published}
              </p>
            </div>
            <div className="rounded-[26px] border border-[#e5ddd6] bg-white p-5 shadow-[0_14px_30px_rgba(16,16,16,0.05)]">
              <p className="text-[0.76rem] uppercase tracking-[0.16em] text-[#8a847d]">
                {t("statsDraft")}
              </p>
              <p className="mt-3 font-serif text-[2.3rem] leading-none text-[#1d1d1d]">
                {stats.draft}
              </p>
            </div>
          </div>

          <AdminQuoteRequestsPanel enabled={isManager} locale={activeLocale} />

          <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="rounded-[30px] border border-[#e7dfd8] bg-white p-6 shadow-[0_20px_60px_rgba(24,24,24,0.08)] sm:p-8">
              <div className="flex flex-col gap-4 border-b border-[#ede6df] pb-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-[0.78rem] uppercase tracking-[0.18em] text-[#8a847d]">
                    {selectedRoomId ? t("editEyebrow") : t("createEyebrow")}
                  </p>
                  <h1 className="mt-3 font-serif text-[2.3rem] leading-[0.95] text-[#1d1d1d]">
                    {selectedRoomId ? t("editTitle") : t("createTitle")}
                  </h1>
                </div>
                <button
                  className="inline-flex items-center gap-2 rounded-full border border-[#ddd5cf] bg-[#fcfaf7] px-4 py-3 text-[0.92rem] font-medium text-[#1d1d1d] transition hover:bg-white"
                  onClick={resetToCreateMode}
                  type="button"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t("newRoomButton")}</span>
                </button>
              </div>

              <form className="mt-6 space-y-8" onSubmit={handleSubmit}>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("slugLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      onChange={(event) => updateFormField("slug", event.target.value)}
                      placeholder="ocean-balcony-studio"
                      required
                      type="text"
                      value={form.slug}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("statusLabel")}
                    </span>
                    <select
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      onChange={(event) =>
                        updateFormField("status", event.target.value as RoomStatus)
                      }
                      value={form.status}
                    >
                      {roomStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("nameLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      onChange={(event) => updateFormField("name", event.target.value)}
                      required
                      type="text"
                      value={form.name}
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("buildingLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      onChange={(event) => updateFormField("building", event.target.value)}
                      placeholder={t("buildingPlaceholder")}
                      type="text"
                      value={form.building}
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("shortDescriptionLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      onChange={(event) =>
                        updateFormField("shortDescription", event.target.value)
                      }
                      required
                      type="text"
                      value={form.shortDescription}
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("descriptionLabel")}
                    </span>
                    <textarea
                      className="min-h-[140px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 py-3 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      onChange={(event) => updateFormField("description", event.target.value)}
                      required
                      value={form.description}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("basePriceLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      min="0"
                      onChange={(event) => updateFormField("basePrice", event.target.value)}
                      required
                      type="number"
                      value={form.basePrice}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("currencyLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 uppercase text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      maxLength={3}
                      onChange={(event) => updateFormField("currency", event.target.value)}
                      type="text"
                      value={form.currency}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("guestsLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      min="1"
                      onChange={(event) => updateFormField("maxGuests", event.target.value)}
                      required
                      type="number"
                      value={form.maxGuests}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("bedroomsLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      min="0"
                      onChange={(event) => updateFormField("bedrooms", event.target.value)}
                      required
                      type="number"
                      value={form.bedrooms}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("bathroomsLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      min="0"
                      onChange={(event) => updateFormField("bathrooms", event.target.value)}
                      required
                      type="number"
                      value={form.bathrooms}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
                      {t("areaLabel")}
                    </span>
                    <input
                      className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                      min="0"
                      onChange={(event) =>
                        updateFormField("areaSquareMeters", event.target.value)
                      }
                      type="number"
                      value={form.areaSquareMeters}
                    />
                  </label>
                </div>

                <div className="grid gap-6 xl:grid-cols-2">
                  <div className="rounded-[24px] border border-[#ece5de] bg-[#fcfaf7] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[0.78rem] uppercase tracking-[0.18em] text-[#8a847d]">
                          {t("imagesEyebrow")}
                        </p>
                        <h2 className="mt-2 font-serif text-[1.55rem] leading-none text-[#1d1d1d]">
                          {t("imagesTitle")}
                        </h2>
                      </div>
                      <button
                        className="rounded-full border border-[#ddd5cf] bg-white px-4 py-2 text-[0.82rem] font-medium text-[#1d1d1d] transition hover:bg-[#fff]"
                        onClick={addImageRow}
                        type="button"
                      >
                        {t("addImage")}
                      </button>
                    </div>

                    <div className="mt-4 space-y-4">
                      {form.images.map((image, index) => (
                        <div
                          key={`image-${index}`}
                          className="rounded-[20px] border border-[#e8dfd7] bg-white p-4"
                        >
                          <div className="grid gap-3">
                            <input
                              className="h-[46px] rounded-[16px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.92rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                              onChange={(event) =>
                                updateImage(index, "url", event.target.value)
                              }
                              placeholder={t("imageUrlPlaceholder")}
                              type="text"
                              value={image.url}
                            />
                            <input
                              className="h-[46px] rounded-[16px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.92rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                              onChange={(event) =>
                                updateImage(index, "alt", event.target.value)
                              }
                              placeholder={t("imageAltPlaceholder")}
                              type="text"
                              value={image.alt}
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#ddd5cf] bg-[#fcfaf7] px-3 py-2 text-[0.78rem] font-medium text-[#1d1d1d] transition hover:bg-white">
                                {uploadingImageIndex === index ? (
                                  <LoaderCircle className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Upload className="h-4 w-4" />
                                )}
                                <span>
                                  {uploadingImageIndex === index
                                    ? t("uploadingImage")
                                    : t("uploadImage")}
                                </span>
                                <input
                                  accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                                  className="hidden"
                                  disabled={uploadingImageIndex !== null}
                                  onChange={(event) => handleImageFileChange(index, event)}
                                  type="file"
                                />
                              </label>
                              {image.url ? (
                                <a
                                  className="text-[0.78rem] font-medium text-[#866010] underline underline-offset-[0.22em]"
                                  href={image.url}
                                  rel="noreferrer"
                                  target="_blank"
                                >
                                  {t("openImage")}
                                </a>
                              ) : (
                                <span className="text-[0.76rem] text-[#8a847d]">
                                  {t("uploadHint")}
                                </span>
                              )}
                            </div>
                            <button
                              className="justify-self-start rounded-full border border-[#ead8d4] px-3 py-2 text-[0.78rem] font-medium text-[#8d4c45] transition hover:bg-[#fff5f2]"
                              onClick={() => removeImageRow(index)}
                              type="button"
                            >
                              {t("removeRow")}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-[#ece5de] bg-[#fcfaf7] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[0.78rem] uppercase tracking-[0.18em] text-[#8a847d]">
                          {t("amenitiesEyebrow")}
                        </p>
                        <h2 className="mt-2 font-serif text-[1.55rem] leading-none text-[#1d1d1d]">
                          {t("amenitiesTitle")}
                        </h2>
                      </div>
                      <button
                        className="rounded-full border border-[#ddd5cf] bg-white px-4 py-2 text-[0.82rem] font-medium text-[#1d1d1d] transition hover:bg-[#fff]"
                        onClick={addAmenityRow}
                        type="button"
                      >
                        {t("addAmenity")}
                      </button>
                    </div>

                    <div className="mt-4 space-y-4">
                      {form.amenities.map((amenity, index) => (
                        <div
                          key={`amenity-${index}`}
                          className="rounded-[20px] border border-[#e8dfd7] bg-white p-4"
                        >
                          <div className="grid gap-3">
                            <input
                              className="h-[46px] rounded-[16px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.92rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                              onChange={(event) =>
                                updateAmenity(index, "slug", event.target.value)
                              }
                              placeholder={t("amenitySlugPlaceholder")}
                              type="text"
                              value={amenity.slug}
                            />
                            <input
                              className="h-[46px] rounded-[16px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.92rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
                              onChange={(event) =>
                                updateAmenity(index, "name", event.target.value)
                              }
                              placeholder={t("amenityNamePlaceholder")}
                              type="text"
                              value={amenity.name}
                            />
                            <button
                              className="justify-self-start rounded-full border border-[#ead8d4] px-3 py-2 text-[0.78rem] font-medium text-[#8d4c45] transition hover:bg-[#fff5f2]"
                              onClick={() => removeAmenityRow(index)}
                              type="button"
                            >
                              {t("removeRow")}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {feedbackMessage ? (
                  <div className="rounded-[20px] border border-[#d9ead8] bg-[#f3fbf2] px-4 py-3 text-[0.92rem] text-[#276837]">
                    {feedbackMessage}
                  </div>
                ) : null}

                {errorMessage ? (
                  <div className="rounded-[20px] border border-[#f0c6c6] bg-[#fff5f5] px-4 py-3 text-[0.92rem] text-[#a33a3a]">
                    {errorMessage}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1d] px-5 py-3 text-[0.94rem] font-medium text-white transition hover:bg-[#33312e] disabled:cursor-not-allowed disabled:opacity-70"
                    disabled={isSaving}
                    type="submit"
                  >
                    {isSaving ? (
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4" />
                    )}
                    <span>{selectedRoomId ? t("saveChanges") : t("createRoomButton")}</span>
                  </button>
                  {selectedRoomId ? (
                    <button
                      className="inline-flex items-center gap-2 rounded-full border border-[#ead8d4] bg-white px-5 py-3 text-[0.94rem] font-medium text-[#8d4c45] transition hover:bg-[#fff5f2] disabled:cursor-not-allowed disabled:opacity-70"
                      disabled={deleteMutation.isPending}
                      onClick={() => handleDelete(selectedRoomId)}
                      type="button"
                    >
                      {deleteMutation.isPending ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                      <span>{t("deleteRoomButton")}</span>
                    </button>
                  ) : null}
                </div>
              </form>
            </div>

            <div className="rounded-[30px] border border-[#e7dfd8] bg-white p-6 shadow-[0_20px_60px_rgba(24,24,24,0.08)] sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-[#ede6df] pb-6">
                <div>
                  <p className="text-[0.78rem] uppercase tracking-[0.18em] text-[#8a847d]">
                    {t("listEyebrow")}
                  </p>
                  <h2 className="mt-3 font-serif text-[2rem] leading-[0.95] text-[#1d1d1d]">
                    {t("listTitle")}
                  </h2>
                </div>
                {roomsQuery.isPending ? (
                  <LoaderCircle className="h-5 w-5 animate-spin text-[#866010]" />
                ) : null}
              </div>

              <div className="mt-6 space-y-4">
                {rooms.map((room) => (
                  <article
                    key={room.id}
                    className={cn(
                      "rounded-[24px] border p-4 transition",
                      selectedRoomId === room.id
                        ? "border-[#d5b063] bg-[#fffaf0]"
                        : "border-[#ece5de] bg-[#fcfaf7]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <RoomStatusBadge status={room.status} />
                        <h3 className="mt-3 font-serif text-[1.45rem] leading-[1] text-[#1d1d1d]">
                          {room.name}
                        </h3>
                        <p className="mt-2 text-[0.92rem] leading-7 text-[#5f5b57]">
                          {room.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 text-[0.82rem] text-[#5f5953]">
                      {room.building ? (
                        <span className="rounded-full border border-[#e4ddd6] bg-white px-3 py-1.5">
                          {room.building}
                        </span>
                      ) : null}
                      <span className="rounded-full border border-[#e4ddd6] bg-white px-3 py-1.5">
                        {room.maxGuests} {t("guestsChip")}
                      </span>
                      <span className="rounded-full border border-[#e4ddd6] bg-white px-3 py-1.5">
                        {room.bedrooms} {t("bedroomsChip")}
                      </span>
                      <span className="rounded-full border border-[#e4ddd6] bg-white px-3 py-1.5">
                        {room.basePrice.toLocaleString(activeLocale === "vi" ? "vi-VN" : "en-US")}{" "}
                        {room.currency}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        className="inline-flex items-center gap-2 rounded-full border border-[#ddd5cf] bg-white px-4 py-2.5 text-[0.88rem] font-medium text-[#1d1d1d] transition hover:bg-[#fff]"
                        onClick={() => {
                          setSelectedRoomId(room.id);
                          setForm(mapRoomToFormState(room));
                          setFeedbackMessage(null);
                          setErrorMessage(null);
                        }}
                        type="button"
                      >
                        <PencilLine className="h-4 w-4" />
                        <span>{t("editButton")}</span>
                      </button>
                      <button
                        className="inline-flex items-center gap-2 rounded-full border border-[#ead8d4] bg-white px-4 py-2.5 text-[0.88rem] font-medium text-[#8d4c45] transition hover:bg-[#fff5f2]"
                        onClick={() => handleDelete(room.id)}
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>{t("deleteButton")}</span>
                      </button>
                    </div>
                  </article>
                ))}

                {!roomsQuery.isPending && !rooms.length ? (
                  <div className="rounded-[24px] border border-dashed border-[#ddd5cf] bg-[#fcfaf7] px-5 py-8 text-center text-[0.95rem] text-[#5f5953]">
                    {t("emptyState")}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
