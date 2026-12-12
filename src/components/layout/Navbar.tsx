"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo, type LogoImage } from "./Logo";

type Props = {
  locale: Locale;
  logo: LogoImage;
  nav: Dictionary["nav"];
  bookingUrl: string;
  enquiryUrl: string;
  enquiryLabel: string;
};

export function Navbar({ locale, logo, nav, bookingUrl, enquiryUrl, enquiryLabel }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    // Close the mobile menu if the window grows to the desktop layout.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  const links = [
    { href: "#experience", label: nav.experience },
    { href: "#gallery", label: nav.gallery },
    { href: "#packages", label: nav.packages },
    { href: "#faq", label: nav.faq },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled || open
          ? "border-gold/20 bg-obsidian/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[83rem] items-center justify-between gap-4 px-6">
        <a href="#top" aria-label={`The 1997 Photobooth. ${nav.home}`}>
          <Logo image={logo} className="h-11 sm:h-14" />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label-caps relative py-2 text-ivory/75 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-ivory hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch current={locale} label={nav.language} />
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={enquiryLabel}
            title={enquiryLabel}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-champagne transition duration-300 hover:border-gold hover:bg-gold hover:text-obsidian"
          >
            <WhatsAppIcon className="size-5" />
          </a>
          <ButtonLink href={bookingUrl} data-umami-event="booking" data-umami-event-place="navbar" external size="sm" className="hidden! sm:inline-flex!">
            {nav.cta}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            className="-mr-2 p-2 text-champagne lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/*
        Collapsed with CSS on purpose: animating height in JavaScript restores the
        scroll position while measuring, which cancels the jump to the tapped section.
      */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex max-h-[calc(100svh-5rem)] flex-col overflow-y-auto px-6 pb-8">
            {links.map((link) => (
              <li key={link.href} className="border-t border-gold/10">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-serif text-2xl text-ivory"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <ButtonLink href={bookingUrl} data-umami-event="booking" data-umami-event-place="navbar" external className="w-full">
                {nav.cta}
              </ButtonLink>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
