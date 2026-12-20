"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Download, Mail, Menu, X } from "lucide-react";
import { CONTACT } from "@/data/site";
import type { Resource } from "@/lib/downloads";
import Logo from "./Logo";
import NavDropdown from "./NavDropdown";
import { ProductsMenu, SanitaryMenu, SizesMenu } from "./HeaderMenus";
import ResourceCentre from "./ResourceCentre";
import { scrollToSection, useActiveSection } from "./sectionNav";

// Export Network and Insights are pages of their own; Contact Us scrolls to the homepage form
const LINKS: { href: string; label: string; section?: string }[] = [
  { href: "/export-network", label: "Export Network" },
  { href: "/insights", label: "Insights" },
  { href: "/#enquiry", section: "enquiry", label: "Contact Us" },
];
// the header quote button goes straight to the form (other quote links keep QUOTE_HREF)
const QUOTE_FORM_HREF = "/#enquiry-form";

// 0.875rem at lg so all seven items fit from 1024px; the full 0.9375rem from xl
const navText = "t-nav whitespace-nowrap text-[0.875rem] xl:text-[0.9375rem] text-on-dark transition-colors hover:text-gold py-1";

/** Touch-friendly accordion for the mobile drawer (native <details> = keyboard & screen-reader support) */
function DrawerSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <details className="group border-b border-line-dark [&_summary::-webkit-details-marker]:hidden">
      <summary className="t-nav flex min-h-13 cursor-pointer list-none items-center justify-between text-on-dark">
        {title}
        <ChevronDown className="size-4 text-gold transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}

export default function Header({ resources }: { resources: Resource[] }) {
  const [open, setOpen] = useState(false);
  // the drawer (with its compact menus) renders the first time it is opened, not with every page load
  const [drawerReady, setDrawerReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer: Escape closes, page behind doesn't scroll
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const onHome = pathname === "/";
  const current = useActiveSection(onHome);
  const onProducts = pathname.startsWith("/products") || current === "porcelain-tiles";
  const onSanitaryware = pathname.startsWith("/sanitaryware") || current === "sanitaryware";

  // On the homepage, section links scroll smoothly in place (no route change); elsewhere they navigate to /#id.
  const goTo = (e: MouseEvent, id: string) => {
    if (!onHome || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    // let the drawer close (and release the scroll lock) before scrolling
    if (wasOpen) requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
    else scrollToSection(id);
  };
  // dropdown parents (desktop mouse click): scroll on the homepage; elsewhere keep the dropdown toggle
  const parentNav = (id: string) => (onHome ? () => scrollToSection(id) : undefined);

  return (
    <header
      className={`header-surface surface-dark sticky top-0 z-50 border-b transition-[box-shadow,border-color] duration-300 ${
        scrolled || open ? "border-gold/25 shadow-[0_12px_32px_-18px_rgb(0_0_0/0.65)]" : "border-line-dark"
      }`}
    >
      <div className="wrap flex h-(--header-h) items-center justify-between gap-3 sm:gap-6">
        <Logo light />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-8">
          <NavDropdown label="Porcelain Tiles" active={onProducts} onTriggerNavigate={parentNav("porcelain-tiles")} triggerClassName={`${navText} ${onProducts ? "!text-gold" : ""}`}>
            <ProductsMenu />
          </NavDropdown>
          <NavDropdown label="Sanitaryware" active={onSanitaryware} onTriggerNavigate={parentNav("sanitaryware")} triggerClassName={`${navText} ${onSanitaryware ? "!text-gold" : ""}`}>
            <SanitaryMenu />
          </NavDropdown>
          <NavDropdown label="Sizes" active={current === "sizes"} onTriggerNavigate={parentNav("sizes")} triggerClassName={`${navText} ${current === "sizes" ? "!text-gold" : ""}`}>
            <SizesMenu />
          </NavDropdown>
          {LINKS.map(l => {
            const on = l.section ? current === l.section : pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={e => (l.section ? goTo(e, l.section) : setOpen(false))}
                aria-current={on ? (l.section ? "location" : "page") : undefined}
                className={`group relative ${navText} ${on ? "!text-gold" : ""}`}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </Link>
            );
          })}
          <Link href={QUOTE_FORM_HREF} onClick={e => goTo(e, "enquiry-form")} className="btn btn-sm ml-1 whitespace-nowrap">
            Get a Quote <ArrowRight />
          </Link>
        </nav>

        {/* Mobile: quick quote + menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link href={QUOTE_FORM_HREF} className="btn btn-sm !px-4" onClick={e => (onHome ? goTo(e, "enquiry-form") : close())}>
            Quote
          </Link>
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-full text-on-dark transition hover:bg-white/10"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => {
              setDrawerReady(true);
              setOpen(o => !o);
            }}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-line-dark bg-night lg:hidden"
        onClick={e => (e.target as HTMLElement).closest("a") && close()}
      >
        {drawerReady && (
        <nav aria-label="Mobile" className="wrap pt-2 pb-8">
          <DrawerSection title={<span className={onProducts ? "text-gold" : ""}>Porcelain Tiles</span>}>
            <ProductsMenu compact />
          </DrawerSection>
          <DrawerSection title={<span className={onSanitaryware ? "text-gold" : ""}>Sanitaryware</span>}>
            <SanitaryMenu compact />
          </DrawerSection>
          <DrawerSection title="Sizes">
            <SizesMenu compact />
          </DrawerSection>
          {LINKS.map(l => {
            const on = l.section ? current === l.section : pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={e => (l.section ? goTo(e, l.section) : setOpen(false))}
                aria-current={on ? (l.section ? "location" : "page") : undefined}
                className={`t-nav flex min-h-13 items-center border-b border-line-dark ${on ? "text-gold" : "text-on-dark"}`}
              >
                {l.label}
              </Link>
            );
          })}

          <p className="t-overline mt-7 mb-1 text-xs tracking-[0.16em] text-gold uppercase">Export desk</p>
          <a href={`mailto:${CONTACT.email}`} className="t-label flex min-h-12 items-center gap-3 text-on-dark/90">
            <Mail className="size-4 text-gold" aria-hidden /> {CONTACT.email}
          </a>
          <DrawerSection
            title={
              <span className="t-label flex items-center gap-3 text-on-dark/90">
                <Download className="size-4 text-gold" aria-hidden /> Downloads · Resource Centre
              </span>
            }
          >
            <ResourceCentre resources={resources} variant="drawer" />
          </DrawerSection>

          <Link href={QUOTE_FORM_HREF} onClick={e => goTo(e, "enquiry-form")} className="btn mt-7 w-full">
            Get a Quote <ArrowRight />
          </Link>
        </nav>
        )}
      </div>
    </header>
  );
}
