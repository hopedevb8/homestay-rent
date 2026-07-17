import Image from "next/image";
import NextLink from "next/link";
import { Check, MapPin } from "lucide-react";
import { renderPolicyGroup } from "@/components/home-detail/home-detail-shared";
import { Link } from "@/i18n/navigation";
import type { HomeDetailPageData } from "@/types/plum-guide-home";

export function AboutSection({ data }: { data: HomeDetailPageData }) {
  const { home, labels } = data;

  return (
    <section className="px-4 pb-16 sm:px-6 md:px-8">
      <div className="plum-container border-t border-[#ece6e1] pt-16">
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          <h2 className="font-serif text-[2.2rem] leading-none text-[#1d1d1d]">
            {labels.aboutHeading}
          </h2>
          <div className="space-y-10">
            <div className="grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
              <div>
                <h3 className="mb-5 font-serif text-[1.65rem] text-[#1d1d1d]">
                  {labels.amenitiesHeading}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {home.amenities.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-[0.96rem] text-[#3d3935]"
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#f7e2aa] text-[#7b5a1f]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <details className="mt-6">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-2 border border-[#d9d1cb] px-4 py-3 text-[0.92rem] text-[#1d1d1d]">
                    {labels.amenitiesCta} ({home.amenitiesCount})
                  </summary>
                  <div className="mt-4 rounded-[8px] border border-[#ece6e1] bg-[#fcfaf7] p-4 text-[0.94rem] leading-7 text-[#534d47]">
                    {labels.amenitiesDetailsCopy}
                  </div>
                </details>
              </div>

              <div>
                <h3 className="mb-5 font-serif text-[1.65rem] text-[#1d1d1d]">
                  {labels.configurationHeading}
                </h3>
                <div className="space-y-3 text-[0.96rem] text-[#3d3935]">
                  {home.roomConfiguration.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#f2f0ec] text-[#6f6964]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <details className="mt-6">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-2 border border-[#d9d1cb] px-4 py-3 text-[0.92rem] text-[#1d1d1d]">
                    {labels.configurationCta}
                  </summary>
                  <div className="mt-4 rounded-[8px] border border-[#ece6e1] bg-[#fcfaf7] p-4 text-[0.94rem] leading-7 text-[#534d47]">
                    {labels.configurationDetailsCopy}
                  </div>
                </details>
              </div>
            </div>

            <div className="border-t border-[#ece6e1] pt-10">
              <h3 className="font-serif text-[2rem] text-[#1d1d1d]">
                {labels.extrasHeading}
              </h3>
              <p className="mt-3 text-[0.94rem] text-[#7d7670]">
                {labels.extrasCopy}
              </p>
              <div className="mt-8 grid gap-8 xl:grid-cols-2">
                <div>
                  <h4 className="mb-4 font-medium text-[#1d1d1d]">
                    {labels.vipServicesHeading}
                  </h4>
                  <ul className="space-y-3 text-[0.96rem] text-[#3d3935]">
                    {home.vipServices.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#f7e2aa] text-[#7b5a1f]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4 font-medium text-[#1d1d1d]">
                    {labels.additionalFeesHeading}
                  </h4>
                  <ul className="space-y-3 text-[0.96rem] leading-7 text-[#3d3935]">
                    {home.additionalFees.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LocalGuideSection({ data }: { data: HomeDetailPageData }) {
  const { home, labels } = data;

  return (
    <section className="px-4 pb-16 sm:px-6 md:px-8">
      <div className="plum-container border-t border-[#ece6e1] pt-16">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <h2 className="font-serif text-[2.2rem] leading-none text-[#1d1d1d]">
            {labels.localGuideHeading}
          </h2>
          <div>
            <h3 className="font-medium text-[#1d1d1d]">{home.localGuideTitle}</h3>
            <p className="mt-4 max-w-[62ch] text-[0.98rem] leading-8 text-[#47413c]">
              {home.localGuideCopy}
            </p>
            <details className="mt-5">
              <summary className="cursor-pointer list-none text-[0.92rem] text-[#866010] underline underline-offset-[0.24em]">
                {labels.localGuideCta}
              </summary>
              <p className="mt-4 max-w-[62ch] text-[0.96rem] leading-7 text-[#5d5751]">
                {labels.localGuideDetailsCopy}
              </p>
            </details>

            <div className="mt-10 flex aspect-[2.65] items-center justify-center overflow-hidden rounded-[10px] bg-[#ddd7d1]">
              <div className="text-center text-[#5b554e]">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_12px_28px_rgba(0,0,0,0.08)]">
                  <MapPin className="h-5 w-5" />
                </span>
                <p className="mt-4 font-medium">{labels.mapLabel}</p>
                <p className="mt-1 text-[0.92rem]">{labels.mapPlaceholderCopy}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookingPoliciesSection({ data }: { data: HomeDetailPageData }) {
  const { home, labels } = data;

  return (
    <section className="bg-[#f7f3ef] px-4 py-16 sm:px-6 md:px-8">
      <div className="plum-container">
        <h2 className="font-serif text-[2.4rem] leading-none text-[#1d1d1d]">
          {labels.bookingPoliciesHeading}
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {home.policies.map((group) => (
            <div key={group.title}>{renderPolicyGroup(group)}</div>
          ))}
          <div className="space-y-5">
            <h3 className="font-serif text-[1.7rem] leading-[1.05] text-[#1d1d1d]">
              {home.cancellationTitle}
            </h3>
            <div className="rounded-[14px] border border-[#e8ddd2] bg-white p-5">
              <p className="text-[0.82rem] uppercase tracking-[0.16em] text-[#7d7670]">
                {home.cancellationLead}
              </p>
              <p className="mt-4 text-[0.96rem] leading-7 text-[#3d3935]">
                {home.cancellationCopy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HostSection({ data }: { data: HomeDetailPageData }) {
  const { home, labels } = data;

  return (
    <section
      className="scroll-mt-28 px-4 py-16 sm:px-6 md:px-8"
      id="host-section"
    >
      <div className="plum-container border-t border-[#ece6e1] pt-16">
        <h2 className="font-serif text-[2.3rem] leading-none text-[#1d1d1d]">
          {labels.hostHeading}
        </h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <h3 className="font-serif text-[1.9rem] leading-[1.08] text-[#1d1d1d]">
              {labels.managedByPrefix} {home.hostName}
            </h3>
            <p className="mt-5 max-w-[64ch] text-[0.98rem] leading-8 text-[#47413c]">
              {home.hostCopy}
            </p>
            <button
              className="mt-8 border border-[#d9d1cb] px-5 py-3 text-[0.92rem] text-[#1d1d1d]"
              type="button"
            >
              {labels.askHostButton}
            </button>
          </div>
          <div className="rounded-[16px] border border-[#ece6e1] bg-[#fcfaf7] p-6">
            <p className="text-[0.82rem] uppercase tracking-[0.16em] text-[#7d7670]">
              {labels.awardTitle}
            </p>
            <p className="mt-4 text-[0.96rem] leading-7 text-[#3d3935]">
              {home.hostBadge}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SimilarHomeCard({
  item,
}: {
  item: HomeDetailPageData["home"]["similarHomes"][number];
}) {
  return (
    <>
      <div className="relative aspect-[1.18] bg-[#efe8e0]">
        <Image
          alt={item.title}
          className="object-cover"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          src={item.image}
          unoptimized
        />
      </div>
      <div className="p-5">
        <p className="text-[0.78rem] uppercase tracking-[0.16em] text-[#7d7670]">
          {item.location}
        </p>
        <h3 className="mt-3 font-serif text-[1.65rem] leading-[1.02] text-[#1d1d1d]">
          {item.title}
        </h3>
      </div>
    </>
  );
}

export function SimilarHomesSection({ data }: { data: HomeDetailPageData }) {
  return (
    <section className="border-t border-[#ece6e1] bg-[#fcfaf7] px-4 py-16 sm:px-6 md:px-8">
      <div className="plum-container">
        <h2 className="font-serif text-[2.25rem] leading-none text-[#1d1d1d]">
          {data.labels.similarHeading}
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.home.similarHomes.map((item) =>
            item.href.startsWith("http") ? (
              <NextLink
                key={item.title}
                className="overflow-hidden rounded-[10px] border border-[#ebe4de] bg-white transition hover:shadow-[0_16px_32px_rgba(20,20,20,0.06)]"
                href={item.href}
                rel="noreferrer"
                target="_blank"
              >
                <SimilarHomeCard item={item} />
              </NextLink>
            ) : (
              <Link
                key={item.title}
                className="overflow-hidden rounded-[10px] border border-[#ebe4de] bg-white transition hover:shadow-[0_16px_32px_rgba(20,20,20,0.06)]"
                href={item.href}
              >
                <SimilarHomeCard item={item} />
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function MobileBookingBar({ data }: { data: HomeDetailPageData }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e6ddd5] bg-white px-4 py-3 shadow-[0_-16px_36px_rgba(20,20,20,0.08)] lg:hidden">
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.92rem] font-medium text-[#1d1d1d]">
            {data.labels.pricePrompt}
          </p>
          <p className="mt-1 text-[0.8rem] text-[#7d7670]">
            {data.labels.noChargeNote}
          </p>
        </div>
        <button
          className="shrink-0 rounded-full bg-[#fdbb30] px-5 py-3 text-[0.92rem] font-medium text-[#1d1d1d]"
          type="button"
        >
          {data.labels.availabilityCta}
        </button>
      </div>
    </div>
  );
}
