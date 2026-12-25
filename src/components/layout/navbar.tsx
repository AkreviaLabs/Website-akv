"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Container } from "./container";
import { NavServicesPanel } from "./nav-services-panel";
import { BookCallLink } from "@/components/cta/book-call-link";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";
import { ICONS } from "@/components/home/icons";
import { SERVICES } from "@/data/services";
import { SERVICE_ICON } from "@/data/hero-examples";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/blog", label: "Blog" },
];

const PANEL_ID = "nav-services-panel";
const MENU_ID = "mobile-menu";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A link is current when the path is its route or below it. Hash links ("/#…") are never current. */
function isCurrent(pathname: string | null, href: string) {
  if (!pathname || href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Close a menu when a link inside it is followed. */
function closeOnLink(close: () => void) {
  return (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a")) close();
  };
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  const headerRef = useRef<HTMLElement>(null);
  const panelButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Route changed: close whatever was open.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Phone menu: lock body scroll, move focus into the menu, close if the window grows past phone width.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // Escape closes the panel or the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!panelOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (panelOpen) {
        setPanelOpen(false);
        panelButtonRef.current?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panelOpen, menuOpen]);

  // A click anywhere outside the panel card and its toggle button closes the panel.
  useEffect(() => {
    if (!panelOpen) return;
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (panelRef.current?.contains(t) || panelButtonRef.current?.contains(t)) return;
      setPanelOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [panelOpen]);

  const closeMenu = () => setMenuOpen(false);
  const closePanel = () => setPanelOpen(false);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 motion-reduce:transition-none",
        menuOpen
          ? "border-border bg-white"
          : scrolled
            ? "border-border bg-white/90 backdrop-blur-md backdrop-saturate-150"
            : "border-transparent bg-transparent",
      )}
    >
      <Container>
        <nav
          aria-label="Main"
          className={cn(
            "flex h-[60px] items-center justify-between gap-[16px] transition-[height] duration-200 ease-out motion-reduce:transition-none",
            scrolled ? "md:h-[60px]" : "md:h-[72px]",
          )}
        >
          <Link href="/" onClick={closeMenu} className={cn("flex shrink-0 items-center rounded-[6px]", focusRing)}>
            <Image src="/assets/logo-light.svg" alt="Akrevia" width={148} height={34} className="object-contain" priority />
          </Link>

          <ul className="hidden items-center gap-[4px] md:flex">
            <li>
              <button
                ref={panelButtonRef}
                type="button"
                onClick={() => setPanelOpen((v) => !v)}
                aria-expanded={panelOpen}
                aria-controls={PANEL_ID}
                className={cn(
                  "inline-flex h-[38px] items-center gap-[6px] rounded-[8px] px-[12px] text-[15px] font-medium transition-colors hover:bg-ink/[0.04] hover:text-ink",
                  panelOpen ? "bg-ink/[0.04] text-ink" : "text-muted-foreground",
                  focusRing,
                )}
              >
                What we build
                <ChevronDown
                  aria-hidden
                  size={14}
                  className={cn("transition-transform duration-200 motion-reduce:transition-none", panelOpen && "rotate-180")}
                />
              </button>
            </li>
            {LINKS.map((link) => {
              const current = isCurrent(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "inline-flex h-[38px] items-center gap-[6px] rounded-[8px] px-[12px] text-[15px] font-medium transition-colors hover:bg-ink/[0.04] hover:text-ink",
                      current
                        ? "text-ink after:size-[5px] after:rounded-full after:bg-accent-text after:content-['']"
                        : "text-muted-foreground",
                      focusRing,
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-[8px]">
            <WhatsAppLink
              source="nav"
              className="hidden h-[42px] rounded-[10px] px-[16px] text-[14.5px] text-ink md:inline-flex"
            />
            <BookCallLink
              source="nav"
              variant="compact"
              className="h-[38px] rounded-[10px] px-[12px] py-0 text-[13.5px] font-semibold md:h-[42px] md:px-[16px] md:text-[14.5px]"
            >
              Book a call
            </BookCallLink>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={cn(
                "-mr-[8px] inline-flex size-[44px] items-center justify-center rounded-[10px] text-ink md:hidden",
                focusRing,
              )}
            >
              {menuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
            </button>
          </div>
        </nav>
      </Container>

      {panelOpen && (
        <div data-panel-layer className="pointer-events-none absolute inset-x-0 top-full hidden md:block">
          <Container>
            <div
              ref={panelRef}
              onClick={closeOnLink(closePanel)}
              className="pointer-events-auto mx-auto mt-[6px] w-[720px] max-w-full"
            >
              <NavServicesPanel id={PANEL_ID} />
            </div>
          </Container>
        </div>
      )}

      {menuOpen && (
        <div
          id={MENU_ID}
          ref={menuRef}
          onClick={closeOnLink(closeMenu)}
          className="max-h-[calc(100dvh-60px)] overflow-y-auto border-t border-border bg-white md:hidden"
        >
          <Container className="pb-[20px] pt-[8px]">
            <div className="border-b border-border py-[14px]">
              <p className="mb-[8px] text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                What we build
              </p>
              <ul className="grid grid-cols-2 gap-[6px]">
                {SERVICES.map((s) => {
                  const Icon = ICONS[SERVICE_ICON[s.slug]];
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className={cn(
                          "flex h-full min-h-[44px] items-center gap-[8px] rounded-[10px] bg-background p-[10px] text-[14px] font-semibold text-ink",
                          focusRing,
                        )}
                      >
                        <Icon aria-hidden size={16} strokeWidth={1.9} className="shrink-0 text-accent-text" />
                        {s.menuLabel}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <ul className="py-[14px]">
              {LINKS.map((link) => {
                const current = isCurrent(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-[6px] py-[10px] text-[20px] font-semibold tracking-[-0.02em] text-ink",
                        focusRing,
                      )}
                    >
                      {link.label}
                      <ArrowRight aria-hidden size={18} className="text-accent-text" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="grid gap-[8px]">
              <BookCallLink source="nav-mobile" className="h-[52px] w-full text-[15.5px]" />
              <WhatsAppLink source="nav-mobile" label="WhatsApp us" className="h-[52px] w-full text-[15.5px] text-ink" />
            </div>
            <p className="mt-[10px] text-center text-[13px] text-muted-foreground">Free, no obligation</p>
          </Container>
        </div>
      )}
    </header>
  );
}
