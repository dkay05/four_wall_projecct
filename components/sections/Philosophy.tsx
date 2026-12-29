import { MediaSlot } from "@/components/MediaSlot";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

export function Philosophy() {
  const { heading, text } = site.philosophy;
  return (
    <section aria-label={heading} className="split-line relative z-10 bg-offwhite pb-5 pt-5">
      <div className="wall-grid gap-y-10">
        <div className="col-span-12 flex flex-col justify-between gap-8 lg:col-span-4">
          <RevealText text={heading} className="text-title" />
          <p className="max-w-[40ch] text-[1.25rem]">{text}</p>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <MediaSlot id="PHILOSOPHY-01" sizes="(min-width: 1024px) 58vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
