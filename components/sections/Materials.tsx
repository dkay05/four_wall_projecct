import { MediaSlot } from "@/components/MediaSlot";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

export function Materials() {
  const { heading, items } = site.materials;
  return (
    <section aria-label={heading} className="relative z-10 bg-offwhite pb-24 lg:pb-40">
      <RevealText text={heading} className="px-5 pb-12 text-title lg:pb-20" />
      <ul className="mx-5 grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title} className="group border-b border-r border-line p-2">
            <div className="overflow-hidden">
              <div className="transition-transform duration-1000 ease-studio group-hover:scale-[1.04]">
                <MediaSlot id={item.media} sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            </div>
            <h3 className="pb-10 pt-3 text-sub">{item.title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
