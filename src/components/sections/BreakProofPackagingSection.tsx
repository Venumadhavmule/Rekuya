import Image from "next/image";
import { assetUrl } from "@/lib/assets";

const layers = [
  {
    name: "Individual wrapping",
    description: "A paper wrap separates each poothareku from the tray.",
  },
  {
    name: "A cavity for each roll",
    description: "The molded tray keeps the pieces side by side with room between them.",
  },
  {
    name: "Rigid box and outer shipper",
    description: "The keepsake box sits inside a separate outer package for transport.",
  },
];

export function BreakProofPackagingSection() {
  return (
    <section id="break-proof-packaging" className="scroll-mt-20 bg-[#EFE3D0] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <figure className="relative aspect-[4/3] overflow-hidden border border-[#231710]/20 bg-[#D5C1A2]">
          <Image
            src={assetUrl("/images/landing/protective-tray.webp")}
            alt="Gift tray with individual cavities for separately wrapped Pootharekulu"
            fill
            sizes="(max-width: 1023px) 94vw, 52vw"
            className="object-cover"
          />
        </figure>
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.17em] text-[#8B1E24] uppercase">Inside the box</p>
          <h2 className="font-serif-display text-[clamp(2.7rem,5vw,5.3rem)] font-medium leading-[0.91] tracking-[-0.04em]">
            A place for<br className="hidden lg:block" /> every fold.
          </h2>
          <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-[#6B584A] sm:mt-4 sm:text-base">
            Pootharekulu are thin enough to flake when you lift them. Here’s how the Rekuya box is designed to protect them in transit.
          </p>
          <ol className="mt-5 border-y border-[#231710]/20 sm:mt-7">
            {layers.map(({ name, description }, index) => (
              <li key={name} className="grid grid-cols-[2rem_1fr] gap-1.5 border-b border-[#231710]/14 py-3 last:border-0 sm:gap-2.5">
                <span className="pt-1 text-xs font-bold tabular-nums text-[#8B1E24]">0{index + 1}</span>
                <div>
                  <h3 className="font-serif-display text-2xl font-semibold leading-none">{name}</h3>
                  <p className="mt-1 text-sm leading-snug text-[#6B584A]">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
