import { Check } from "lucide-react";
import type { HomeDetailPolicyGroup } from "@/types/plum-guide-home";

export const detailSecondaryActionClass =
  "inline-flex items-center gap-2 rounded-full border border-[#ded7cf] bg-white px-4 py-2.5 text-[0.82rem] font-medium text-[#1d1d1d] transition hover:border-[#cfc6bd] hover:bg-[#fcfaf7]";

export const detailMobileBackActionClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ded7cf] bg-white text-[#1d1d1d] transition hover:border-[#cfc6bd] hover:bg-[#fcfaf7]";

export const detailPrimaryActionClass =
  "inline-flex items-center gap-2 rounded-full bg-[#fdbb30] px-4 py-2.5 text-[0.82rem] font-medium text-[#1d1d1d] shadow-[0_10px_24px_rgba(253,187,48,0.24)] transition hover:bg-[#ffd16e]";

export function renderPolicyGroup(group: HomeDetailPolicyGroup) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-[1.7rem] leading-[1.05] text-[#1d1d1d]">
        {group.title}
      </h3>
      <ul className="space-y-3 text-[0.96rem] leading-7 text-[#3e3a36]">
        {group.items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f7e2aa] text-[#7b5a1f]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
