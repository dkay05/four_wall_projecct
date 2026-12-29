import { MediaSlot } from "@/components/MediaSlot";
import { DotLink } from "@/components/ui/Buttons";
import { ExitFade } from "@/components/ui/ExitFade";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

export function About() {
  const { about, contact } = site;
  return (
    <ExitFade className="z-10 bg-offwhite">
      <section id="about" tabIndex={-1} aria-labelledby="about-title" className="pb-24 pt-5 outline-none lg:pb-40">
        <div className="px-5" id="about-title">
          <div className="float-left mb-2 mr-5 w-[42vw] md:w-[22vw]">
            <MediaSlot id="ABOUT-01" sizes="(min-width: 768px) 22vw, 42vw" />
          </div>
          <RevealText text={about.heading} className="text-display" style={{ textWrap: "wrap" }} />
        </div>
        <div className="wall-grid clear-both gap-y-8 pt-16 lg:pt-28">
          <p className="sub col-span-6 text-[17px] lg:col-span-4">{about.label}</p>
          <address className="sub col-span-6 text-[17px] not-italic lg:col-span-4">
            {contact.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <div className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-4 lg:col-start-9">
            <p className="max-w-[46ch]">{about.text}</p>
            <DotLink href={about.link.href} className="mt-8">{about.link.label}</DotLink>
          </div>
        </div>
      </section>
    </ExitFade>
  );
}
