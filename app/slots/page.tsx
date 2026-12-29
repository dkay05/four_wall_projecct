import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaSlot } from "@/components/MediaSlot";
import { media, type MediaId } from "@/content/media";

export const metadata: Metadata = { title: "Media slots", robots: { index: false, follow: false } };

/** Working sheet of every picture and video the site needs. Not linked or indexed, and off on the live site. */
export default function SlotsPage() {
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <div className="px-5 pb-24 pt-44">
      <h1 className="text-title">Media slots</h1>
      <ul className="mt-14 grid grid-cols-1 items-start gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(media) as MediaId[]).map((id) => (
          <li key={id}>
            <MediaSlot id={id} sizes="25vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}
