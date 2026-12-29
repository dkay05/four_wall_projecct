import type { ReactNode } from "react";
import { TransitionLink } from "./TransitionLink";

/** Ring bullet and underlined label. The ring fills on hover. */
export function DotLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <TransitionLink href={href} className={`sub group inline-flex min-h-11 items-center gap-2.5 text-[17px] ${className}`}>
      <span
        aria-hidden
        className="size-[7px] rounded-full border-[1.5px] border-current transition-colors duration-300 group-hover:bg-current"
      />
      <span className="border-b border-current pb-0.5">{children}</span>
    </TransitionLink>
  );
}

/** Round plus or arrow marker. */
export function Marker({ children = "+", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid size-9 place-items-center rounded-full bg-charcoal text-xl leading-none text-offwhite ${className}`}
    >
      {children}
    </span>
  );
}

export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`sub inline-block self-start whitespace-nowrap rounded-full bg-shade px-2 py-0.5 text-[13px] ${className}`}>
      {children}
    </span>
  );
}
