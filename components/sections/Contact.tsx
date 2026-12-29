import { ContactForm } from "@/components/ContactForm";
import { MediaSlot } from "@/components/MediaSlot";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

export function Contact() {
  const { contact } = site;
  return (
    <section id="contact" tabIndex={-1} aria-label={contact.heading} className="split-line relative z-10 border-t border-line bg-offwhite pb-24 pt-5 outline-none lg:pb-32">
      <div className="wall-grid gap-y-14">
        <div className="col-span-12 flex flex-col justify-between gap-12 lg:col-span-4">
          <div>
            <RevealText text={contact.heading} className="text-title" />
            <p className="mt-6 max-w-[34ch] text-[1.25rem]">{contact.text}</p>
          </div>
          <div>
            <MediaSlot id="CONTACT-01" sizes="(min-width: 1024px) 33vw, 100vw" />
            <address className="mt-5 not-italic">
              <a className="block w-fit py-1 hover:underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              <a className="block w-fit py-1 hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a>
              <span className="block pt-1">{contact.address.join(", ")}</span>
            </address>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6 lg:pt-3">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
