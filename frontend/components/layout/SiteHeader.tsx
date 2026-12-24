"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCmsNavState } from "@/components/cms/usePublishedCms";
import { DIVISION_LINKS, INQUIRY_HREF, INQUIRY_LABEL, PRIMARY_NAV_LINKS, SITE_EXPANSION, isPublicDivisionHref, publicDivisionLabel } from "@/lib/nav";
import { useAuth } from "@/components/auth/AuthProvider";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function navItemClass(active: boolean) {
  return cn(
    "type-nav relative rounded-md px-3 py-2 transition-colors duration-200",
    "after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-gold after:transition-transform after:duration-200",
    active
      ? "bg-brand-gold/20 font-semibold text-brand-navy after:scale-x-100"
      : "text-brand-navy/70 after:scale-x-0 hover:bg-warm-cream hover:text-brand-navy hover:after:scale-x-100",
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { user, isReady, logout } = useAuth();
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const divisionsRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const divisionsHovered = useRef(false);
  const { nav: cmsNav, status: navStatus } = useCmsNavState();
  // Keep layout but hide the built-in links until published nav arrives (or the API is slow).
  const navHolding = navStatus === "loading";

  const primaryLinks = useMemo(() => {
    if (cmsNav?.primary?.length) {
      return cmsNav.primary
        .filter((item) => item.visible)
        .map((item) =>
          item.href === "/training"
            ? { ...item, label: publicDivisionLabel(item.href, item.label) }
            : item,
        );
    }
    return PRIMARY_NAV_LINKS.map((item) => ({
      href: item.href,
      label: item.label,
    }));
  }, [cmsNav]);

  const divisionLinks = useMemo(() => {
    const items = cmsNav?.divisions?.length
      ? cmsNav.divisions.filter((item) => item.visible && isPublicDivisionHref(item.href))
      : DIVISION_LINKS.map((item) => ({
          href: item.href,
          label: item.label,
        }));
    return items.map((item) => ({
      ...item,
      label: publicDivisionLabel(item.href, item.label),
    }));
  }, [cmsNav]);

  const isDivisionActive = divisionLinks.some((item) =>
    isActivePath(pathname, item.href),
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setDivisionsOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDivisionsOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!divisionsOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!divisionsRef.current?.contains(event.target as Node)) {
        setDivisionsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDivisionsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [divisionsOpen]);

  const openDivisions = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    divisionsHovered.current = true;
    setDivisionsOpen(true);
  };

  const scheduleCloseDivisions = () => {
    divisionsHovered.current = false;
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setDivisionsOpen(false), 140);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-surface/95 backdrop-blur-md transition-[box-shadow,border-color,background-color] duration-200",
        scrolled
          ? "border-border-subtle shadow-md"
          : "border-transparent shadow-none",
      )}
    >
      <div className="h-0.5 bg-gradient-to-r from-brand-navy via-brand-orange to-brand-gold" aria-hidden />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`LEAF-C, ${SITE_EXPANSION}`}
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-90 sm:gap-3"
        >
          <Image
            src="/leafc-logo-mark.svg"
            alt=""
            width={43}
            height={48}
            priority
            aria-hidden
            className="h-11 w-auto sm:h-12"
          />
          <div className="leading-none">
            <p className="font-heading text-[0.9375rem] font-semibold tracking-[0.06em] text-brand-navy sm:text-base">
              LEAF-<span className="text-brand-gold">C</span>
            </p>
            <p className="type-eyebrow mt-0.5 text-[10px] text-brand-navy/85 sm:mt-1">
              Law Enforcement Against
            </p>
            <div className="mt-px flex items-center gap-1 sm:mt-0.5">
              <span className="h-px w-2.5 shrink-0 bg-brand-gold sm:w-3" aria-hidden />
              <p className="type-eyebrow text-[10px] text-brand-navy/85">
                Financial Crimes
              </p>
              <span className="h-px w-2.5 shrink-0 bg-brand-gold sm:w-3" aria-hidden />
            </div>
          </div>
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-1 transition-opacity duration-200 xl:flex",
            navHolding ? "opacity-0" : "opacity-100",
          )}
          aria-label="Main"
          aria-busy={navHolding}
        >
          {primaryLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={navItemClass(active)}
              >
                {link.label}
              </Link>
            );
          })}

          <div
            ref={divisionsRef}
            className="relative"
            onMouseEnter={openDivisions}
            onMouseLeave={scheduleCloseDivisions}
          >
            <button
              type="button"
              onClick={() => {
                if (divisionsHovered.current) {
                  setDivisionsOpen(true);
                  return;
                }
                setDivisionsOpen((open) => !open);
              }}
              aria-expanded={divisionsOpen}
              aria-haspopup="true"
              className={cn(
                navItemClass(isDivisionActive || divisionsOpen),
                "flex items-center gap-1",
              )}
            >
              Divisions
              <span
                className={cn(
                  "text-xs transition-transform duration-200",
                  divisionsOpen && "rotate-180",
                )}
                aria-hidden
              >
                ▾
              </span>
            </button>
            {divisionsOpen && (
              <div
                className="absolute right-0 mt-1 w-max min-w-64 overflow-hidden rounded-xl border border-border-subtle bg-surface py-1 shadow-lg"
                role="menu"
              >
                <div className="h-0.5 bg-gradient-to-r from-brand-navy to-brand-orange" aria-hidden />
                {divisionLinks.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "type-nav block whitespace-nowrap border-l-2 px-4 py-2.5 transition-colors duration-150",
                        active
                          ? "border-brand-gold bg-brand-gold/15 font-semibold text-brand-navy"
                          : "border-transparent text-brand-navy/70 hover:border-brand-gold hover:bg-warm-cream hover:text-brand-navy",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <Button href={INQUIRY_HREF} variant="accent" size="touch">
            {INQUIRY_LABEL}
          </Button>
          {isReady && user ? (
            <>
              <Button href="/dashboard" variant="outline" size="sm">
                Workspace
              </Button>
              <Button variant="outline" size="sm" onClick={logout}>
                Sign out
              </Button>
            </>
          ) : null}
        </div>

        <div className="flex items-center xl:hidden">
          <button
            type="button"
            className="rounded-lg p-2 text-heading transition-colors hover:bg-warm-cream"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-border-subtle bg-surface px-4 py-4 xl:hidden"
          aria-label="Mobile"
        >
          <Button href={INQUIRY_HREF} variant="accent" size="touch" className="mb-3 w-full">
            {INQUIRY_LABEL}
          </Button>
          {primaryLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={`m-${link.href}-${link.label}`}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(navItemClass(active), "block")}
              >
                {link.label}
              </Link>
            );
          })}
          <p className="type-eyebrow mt-3 px-3 text-brand-orange">
            Divisions
          </p>
          {divisionLinks.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={`md-${item.href}-${item.label}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(navItemClass(active), "block")}
              >
                {item.label}
              </Link>
            );
          })}
          {isReady && user ? (
            <>
              <Button
                href="/dashboard"
                variant="outline"
                size="sm"
                className="mt-3 w-full"
                onClick={() => setMobileOpen(false)}
              >
                Workspace
              </Button>
              <Button
                variant="accent"
                size="sm"
                className="mt-2 w-full"
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                }}
              >
                Sign out
              </Button>
            </>
          ) : null}
        </nav>
      )}
    </header>
  );
}
