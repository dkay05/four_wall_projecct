"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { TransitionLink } from "./ui/TransitionLink";

const allLinks = [...site.nav.left, ...site.nav.right];

/**
 * At the top of a page: links either side of the logo.
 * After scrolling: links collapse into a pill and a menu button.
 * Colours follow whichever [data-header] section sits behind the bar.
 */
export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(pathname === "/");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > window.innerHeight * 0.12);
      let onDark = false;
      document.querySelectorAll<HTMLElement>("[data-header]").forEach((el) => {
        const box = el.getBoundingClientRect();
        // Narrow pictures count only while they reach the buttons on the right.
        if (box.top <= 24 && box.bottom > 44 && box.right > window.innerWidth - 24) onDark = el.dataset.header === "dark";
      });
      setDark(onDark);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(read);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const button = menuButton.current;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !menu.current || !button) return;
      // Keep focus between the menu button and the menu links.
      const stops = [button, ...menu.current.querySelectorAll<HTMLElement>("a")];
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      button?.focus({ preventScroll: true });
    };
  }, [open, lenis]);

  const light = dark || open;
  const linkClass =
    "sub inline-flex min-h-11 items-center px-2.5 text-[17px] transition-opacity duration-300 group-hover/nav:opacity-30 hover:!opacity-100 focus-visible:!opacity-100";

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-start px-5 pt-3.5 transition-colors duration-300 ${light ? "text-offwhite" : "text-charcoal"}`}
      >
        <nav
          aria-label="Main"
          className={`group/nav col-span-3 col-start-1 row-start-1 hidden grid-cols-[1fr_auto_1fr] transition-[opacity,visibility,translate] duration-400 lg:grid ${scrolled || open ? "invisible -translate-y-3 opacity-0" : ""}`}
        >
          <ul className="pointer-events-auto flex justify-end xl:gap-3">
            {site.nav.left.map((link) => (
              <li key={link.label}>
                <TransitionLink href={link.href} className={linkClass}>{link.label}</TransitionLink>
              </li>
            ))}
          </ul>
          <span className="w-44" />
          <ul className="pointer-events-auto flex justify-start xl:gap-3">
            {site.nav.right.map((link) => (
              <li key={link.label}>
                <TransitionLink href={link.href} className={linkClass}>{link.label}</TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <TransitionLink
          href="/"
          aria-label={`${site.name}, home`}
          onClick={() => setOpen(false)}
          className="pointer-events-auto relative z-10 col-start-2 row-start-1"
        >
          <Logo
            inverted={light}
            plate={scrolled && !open}
            className={`h-auto transition-[width] duration-500 ease-studio ${scrolled ? "w-[74px]" : "w-[88px] lg:w-[112px]"}`}
          />
        </TransitionLink>

        <div className="col-start-3 row-start-1 flex justify-end gap-2">
          <TransitionLink
            href={site.cta.href}
            tabIndex={scrolled && !open ? 0 : -1}
            aria-hidden={!scrolled || open}
            className={`sub hidden min-h-11 items-center rounded-full px-5 text-[16px] transition-[opacity,visibility,background-color,color] duration-300 sm:inline-flex ${light ? "bg-offwhite text-charcoal" : "bg-charcoal text-offwhite"} hover:bg-mustard hover:text-charcoal ${scrolled && !open ? "pointer-events-auto" : "invisible opacity-0"}`}
          >
            {site.cta.label}
          </TransitionLink>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className={`pointer-events-auto grid h-11 w-13 place-items-center rounded-full bg-shade text-charcoal transition-[opacity,visibility,background-color] duration-300 hover:bg-mustard ${scrolled || open ? "" : "lg:invisible lg:opacity-0"}`}
          >
            <span aria-hidden className="relative block h-2 w-4.5">
              <span className={`absolute inset-x-0 top-0 h-[1.5px] bg-current transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-current transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            ref={menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.12, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-end overflow-y-auto bg-charcoal px-5 pb-6 pt-32 text-offwhite"
          >
            <nav aria-label="Menu">
              <ul className="group/menu">
                {allLinks.map((link) => (
                  <li key={link.label} className="border-t border-line-dark">
                    <TransitionLink
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 font-heading text-[clamp(2rem,min(8vw,8.5svh),5rem)] leading-[1.1] tracking-[-0.02em] transition-opacity duration-300 group-hover/menu:opacity-40 hover:!opacity-100"
                    >
                      {link.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-6">
              <a href={`mailto:${site.contact.email}`} className="min-h-11 content-center">{site.contact.email}</a>
              <TransitionLink
                href={site.cta.href}
                onClick={() => setOpen(false)}
                className="sub inline-flex min-h-11 items-center rounded-full bg-mustard px-6 text-charcoal"
              >
                {site.cta.label}
              </TransitionLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
