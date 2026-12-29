import { MediaSlot } from "@/components/MediaSlot";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

export function Store() {
  const { heading, text, items } = site.store;
  return (
    <section id="store" tabIndex={-1} aria-label={heading} className="relative z-10 bg-offwhite pb-24 pt-24 outline-none lg:pb-40 lg:pt-40">
      <div className="mx-5 grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex min-h-[70vw] flex-col justify-between gap-10 border-b border-r border-line p-4 sm:min-h-0">
          <RevealText text={heading} className="text-title" />
          <p className="max-w-[32ch]">{text}</p>
        </div>
        {items.map((id) => (
          <div key={id} className="group overflow-hidden border-b border-r border-line p-2">
            <div className="overflow-hidden">
              <div className="transition-transform duration-1000 ease-studio group-hover:scale-[1.04]">
                <MediaSlot id={id} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
