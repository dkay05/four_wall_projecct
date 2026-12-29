"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "@/lib/hooks";

const Navigate = createContext<(href: string) => boolean>(() => false);

/** Runs the page-drop animation around client-side navigation. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const still = useReducedMotion();
  const finish = useRef<(() => void) | null>(null);

  useEffect(() => {
    finish.current?.();
    finish.current = null;
  }, [pathname]);

  const navigate = useCallback(
    (href: string) => {
      const target = href.split("#")[0] || "/";
      if (still || target === pathname || !("startViewTransition" in document)) return false;
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finish.current = resolve;
            // Never hold the page if navigation is slow.
            setTimeout(resolve, 2500);
            router.push(href);
          }),
      );
      return true;
    },
    [pathname, router, still],
  );

  return <Navigate value={navigate}>{children}</Navigate>;
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export function TransitionLink({ href, onClick, ...props }: Props) {
  const navigate = useContext(Navigate);
  const pathname = usePathname();
  const lenis = useLenis();

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const [path, hash] = href.split("#");
        if ((path || "/") === pathname) {
          // Same page: glide to the section. Without Lenis the browser handles it.
          const target = hash ? document.getElementById(hash) : document.body;
          if (!lenis || !target) return;
          event.preventDefault();
          window.history.pushState(null, "", href);
          lenis.start();
          lenis.scrollTo(hash ? target : 0, {
            duration: 1.2,
            onComplete: () => {
              if (hash) target.focus({ preventScroll: true });
            },
          });
          return;
        }
        if (navigate(href)) event.preventDefault();
      }}
      {...props}
    />
  );
}
