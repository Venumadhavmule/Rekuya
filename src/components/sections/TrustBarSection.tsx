import { Droplets, Layers2, PackageCheck } from "lucide-react";

const details = [
  {
    Icon: Layers2,
    title: "Paper-thin rice sheets",
    description: "Each sweet begins with a delicate reku, lifted from the curve of a clay kunda.",
  },
  {
    Icon: Droplets,
    title: "From bellam to dry fruit",
    description: "The rice layers carry the flavor of warm ghee, jaggery, nuts or a modern filling.",
  },
  {
    Icon: PackageCheck,
    title: "Room for every roll",
    description: "Individual tray cavities keep the delicate folds from pressing against each other.",
  },
];

export function TrustBarSection() {
  return (
    <section className="border-y border-[#231710]/14 bg-[#EFE3D0] px-5 py-5 sm:px-8 sm:py-8" aria-label="What goes into a Rekuya box">
      <div className="mx-auto grid max-w-7xl divide-y divide-[#231710]/16 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {details.map(({ Icon, title, description }) => (
          <div key={title} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0 sm:px-5 sm:py-0 sm:first:pl-0 sm:last:pr-0 lg:gap-4 lg:px-7">
            <Icon className="mt-1 h-5 w-5 shrink-0 text-[#8B1E24]" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h2 className="font-serif-display text-2xl font-semibold leading-none">{title}</h2>
              <p className="mt-1.5 max-w-[35ch] text-sm leading-snug text-[#6B584A]">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
