"use client";

import { LoaderCircle } from "lucide-react";
import { useMemo } from "react";
import { PlumGuideHomeDetail } from "@/components/plum-guide-home-detail";
import { mapApiRoomToDetailPageData } from "@/lib/home-detail-api-mapper";
import type { Locale } from "@/lib/i18n";
import { usePublishedRoomQuery, usePublishedRoomsQuery } from "@/lib/query-hooks";
import type { HomeDetailPageData } from "@/types/plum-guide-home";

type ResolvedHomeDetailPageProps = {
  homeHref: string;
  id: string;
  initialData: HomeDetailPageData | null;
  locale: Locale;
};

function renderFallbackMessage(locale: Locale) {
  if (locale === "vi") {
    return {
      title: "Chưa tải được thông tin căn phòng",
      copy: "Hãy thử tải lại trang hoặc quay về danh sách phòng để chọn một căn khác.",
    };
  }

  return {
    title: "We couldn't load this room",
    copy: "Try refreshing the page or head back to the room list to pick another stay.",
  };
}

export function ResolvedHomeDetailPage({
  homeHref,
  id,
  initialData,
  locale,
}: ResolvedHomeDetailPageProps) {
  const roomQuery = usePublishedRoomQuery(locale, id, !initialData);
  const roomsQuery = usePublishedRoomsQuery(locale);

  const resolvedData = useMemo(() => {
    if (initialData) {
      return initialData;
    }

    if (!roomQuery.data) {
      return null;
    }

    return mapApiRoomToDetailPageData(
      roomQuery.data,
      locale,
      roomsQuery.data ?? [],
    );
  }, [initialData, locale, roomQuery.data, roomsQuery.data]);

  if (resolvedData) {
    return <PlumGuideHomeDetail data={resolvedData} homeHref={homeHref} />;
  }

  if (roomQuery.isPending) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#f7f3ef] px-4 py-12">
        <div className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[0.95rem] text-[#4e4944] shadow-sm">
          <LoaderCircle className="h-4 w-4 animate-spin" />
          <span>{locale === "vi" ? "Đang tải căn phòng..." : "Loading room..."}</span>
        </div>
      </main>
    );
  }

  const fallbackMessage = renderFallbackMessage(locale);

  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#f7f3ef] px-4 py-12">
      <div className="max-w-[32rem] rounded-[30px] border border-[#e7dfd8] bg-white p-8 text-center shadow-[0_20px_60px_rgba(24,24,24,0.08)]">
        <h1 className="font-serif text-[2.2rem] leading-[1] text-[#1d1d1d]">
          {fallbackMessage.title}
        </h1>
        <p className="mt-4 text-[1rem] leading-8 text-[#4e4944]">
          {fallbackMessage.copy}
        </p>
      </div>
    </main>
  );
}
