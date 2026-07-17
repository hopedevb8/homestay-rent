"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/i18n";
import { usePublishedRoomsQuery } from "@/lib/query-hooks";
import { mapApiRoomToCard } from "@/lib/rooms-api";
import type { RoomSection } from "@/types/plum-guide";

function renderDisplayTitle(lead: string, emphasis: string, tail: string) {
  return (
    <h2 className="plum-heading text-[3rem] leading-[0.92] tracking-[0.01em] text-[#1d1d1d] sm:text-[4rem] lg:text-[4.75rem]">
      {lead}{" "}
      <span className="italic font-normal" style={{ fontStyle: "italic" }}>
        {emphasis}
      </span>{" "}
      {tail}
    </h2>
  );
}

export function RoomListSection({
  section,
  locale,
}: {
  section: RoomSection;
  locale: Locale;
}) {
  const [expanded, setExpanded] = useState(false);
  const roomsQuery = usePublishedRoomsQuery(locale);
  const cards = useMemo(() => {
    if (!roomsQuery.data) {
      return section.cards;
    }

    return roomsQuery.data.map((room, index) =>
      mapApiRoomToCard(room, locale, section.cards[index]),
    );
  }, [locale, roomsQuery.data, section.cards]);
  const showEmptyState = roomsQuery.isSuccess && roomsQuery.data.length === 0;
  const visibleCards = expanded
    ? cards
    : cards.slice(0, section.initialCount);

  return (
    <section className="px-4 py-20 sm:px-6 md:px-8 md:py-24">
      <div className="plum-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="mb-4 text-[0.8rem] uppercase tracking-[0.18em] text-[#866010]">
              {section.eyebrow}
            </p>
            {renderDisplayTitle(section.lead, section.emphasis, section.tail)}
          </div>
          <div className="flex max-w-[44rem] items-end">
            <p className="plum-copy text-[1.05rem] leading-8">{section.copy}</p>
          </div>
        </div>

        {showEmptyState ? (
          <div className="mt-12 rounded-[18px] border border-dashed border-[#d8cdc0] bg-[#fcfaf7] px-6 py-12 text-center shadow-[0_10px_30px_rgba(20,20,20,0.03)]">
            <div className="mx-auto max-w-[34rem]">
              <p className="text-[0.78rem] uppercase tracking-[0.18em] text-[#96887a]">
                {locale === "vi" ? "Danh sách đang trống" : "Inventory is empty"}
              </p>
              <h3 className="mt-4 font-serif text-[2rem] leading-[0.95] text-[#1d1d1d] sm:text-[2.4rem]">
                {locale === "vi"
                  ? "Chưa có phòng nào sẵn sàng để hiển thị"
                  : "No rooms are ready to be shown yet"}
              </h3>
              <p className="mt-4 text-[0.98rem] leading-8 text-[#5f5b57]">
                {locale === "vi"
                  ? "Bạn có thể thêm phòng mới từ trang quản trị. Khi có phòng được tạo hoặc publish, section này sẽ tự cập nhật."
                  : "Add rooms from the admin CMS. As soon as a room is created or published, this section will update automatically."}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleCards.map((card) => (
              <article
                key={`${card.title}-${card.price}`}
                className="overflow-hidden rounded-[10px] border border-[#e3ddd7] bg-white shadow-[0_10px_30px_rgba(20,20,20,0.04)]"
              >
                <div className="relative aspect-[1.04]">
                  <Image
                    alt={card.alt}
                    className="object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    src={card.image}
                  />
                  {card.tags?.length ? (
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={`${card.title}-${tag}`}
                          className="rounded-full bg-white/90 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#1d1d1d] backdrop-blur"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="space-y-5 p-6">
                  <div>
                    <h3 className="font-serif text-[1.95rem] leading-[0.94] tracking-[0.01em] text-[#1d1d1d]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[0.96rem] leading-7 text-[#5f5b57]">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {card.specs.map((spec) => (
                      <span
                        key={`${card.title}-${spec}`}
                        className="rounded-full border border-[#e7e0d9] bg-[#faf7f2] px-3 py-1.5 text-[0.82rem] text-[#4d4944]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-end justify-between gap-4 border-t border-[#eee7df] pt-4">
                    <div>
                      <p className="text-[0.72rem] uppercase tracking-[0.16em] text-[#96887a]">
                        {section.priceLabel}
                      </p>
                      <p className="mt-1 text-[1.12rem] font-medium text-[#1d1d1d]">
                        {card.price}
                      </p>
                    </div>
                    <Link
                      className="inline-flex items-center gap-2 text-[0.95rem] text-[#866010] underline decoration-[#cfb37a] underline-offset-[0.24em]"
                      href={card.href}
                    >
                      <span>{section.detailLabel}</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {cards.length > section.initialCount ? (
          <div className="mt-10 flex justify-center">
            <button
              className="rounded-full border border-[#d9d0c8] bg-white px-6 py-3 text-[0.95rem] font-medium text-[#1d1d1d] transition hover:border-[#cbbcae] hover:bg-[#faf7f2]"
              onClick={() => setExpanded((current) => !current)}
              type="button"
            >
              {expanded ? section.showLessLabel : section.showMoreLabel}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
