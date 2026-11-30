import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/reviews-and-faq";

export function FaqCareSection() {
  return (
    <section id="faq-care" className="scroll-mt-20 bg-[#FAF6EE] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.78fr_1fr] lg:gap-14">
        <h2 className="font-serif-display text-[clamp(2.75rem,5.25vw,5.5rem)] font-medium leading-[0.87] tracking-[-0.042em]">
          Good to know<br className="hidden sm:block" /> before you order.
        </h2>
        <div className="border-y border-[#231710]/20">
          {FAQ_ITEMS.map(({ id, question, answer }) => (
            <details key={id} name="rekuya-faq" className="group border-b border-[#231710]/15 last:border-0">
              <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-3 py-3 [&::-webkit-details-marker]:hidden">
                <span className="font-serif-display text-[1.4rem] font-semibold leading-tight sm:text-[1.65rem]">{question}</span>
                <Plus className="h-5 w-5 shrink-0 text-[#8B1E24] transition-transform group-open:rotate-45 motion-reduce:transition-none" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <p className="max-w-[58ch] pb-4 pr-3 text-sm leading-relaxed text-[#6B584A] sm:text-base">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
