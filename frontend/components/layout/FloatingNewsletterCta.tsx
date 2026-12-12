"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NEWSLETTER_HASH = "#stay-informed";

export function FloatingNewsletterCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [nearTarget, setNearTarget] = useState(false);

  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) {
      setVisible(false);
      setNearTarget(false);
      return;
    }

    function update() {
      const target = document.getElementById("stay-informed");
      const scrolled = window.scrollY > 420;
      setVisible(scrolled);

      if (!target) {
        setNearTarget(false);
        return;
      }
      const rect = target.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > 80;
      setNearTarget(inView);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);

  if (!onHome || !visible || nearTarget) return null;

  return (
    <Link
      href={`/${NEWSLETTER_HASH}`}
      className={cn(
        "fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full",
        "bg-gradient-to-r from-brand-orange to-brand-gold px-4 py-3",
        "font-sans text-sm font-semibold text-brand-navy shadow-lg shadow-brand-navy/20",
        "transition-transform duration-200 hover:scale-[1.03] hover:brightness-105",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold",
        "sm:bottom-8 sm:right-8 sm:px-5",
      )}
      onClick={(event) => {
        const target = document.getElementById("stay-informed");
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", NEWSLETTER_HASH);
      }}
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-navy text-xs text-white"
        aria-hidden
      >
        ✉
      </span>
      Join our newsletter
    </Link>
  );
}
